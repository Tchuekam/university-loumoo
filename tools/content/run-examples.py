"""Run every Python example in a course and compare it with the output the chapter prints.

    python3 -I tools/content/run-examples.py <course-id> [chapter-number]

A ```python block followed directly by a ```text block must print exactly that text. If the
text ends in an exception line, the block must raise it. A first line such as
`# The user types: Amara / 19` feeds input(), and the prompt and reply appear in the output.
A block that starts `# file: name.py` is written to disk so a later block can import it.
Blocks in one chapter share their variables. This executes the code in the chapters, so
read a chapter someone else wrote before running it.
"""
import builtins
import contextlib
import io
import os
import re
import sys
import tempfile
import traceback
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2] / "content" / "courses"
FENCE = re.compile(r"^```(\w*)[^\n]*\n(.*?)^```[ \t]*$", re.M | re.S)


def blocks(chapter: Path):
    body = chapter.read_text().split("\n---\n", 1)[1]
    found = [(m.group(1), m.group(2), m.start(), m.end()) for m in FENCE.finditer(body)]
    for i, (lang, code, _, end) in enumerate(found):
        if lang != "python":
            continue
        expected = None
        if i + 1 < len(found) and found[i + 1][0] == "text" and not body[end:found[i + 1][2]].strip():
            expected = found[i + 1][1]
        yield code, expected


def run(code: str, namespace: dict) -> str:
    typed = re.match(r"# The user types: (.*)\n", code)
    replies = iter("" if r == "(nothing)" else r for r in typed.group(1).split(" / ")) if typed else iter(())
    out = io.StringIO()

    def fake_input(prompt=""):
        reply = next(replies)
        out.write(f"{prompt}{reply}\n")
        return reply

    original = builtins.input
    builtins.input = fake_input
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, "example", "exec"), namespace)
    except SystemExit:
        pass
    except BaseException as error:  # the chapter may show the exception on purpose
        out.write(traceback.format_exception(error)[-1])
    finally:
        builtins.input = original
    return out.getvalue()


def check(chapter: Path) -> int:
    failures = 0
    namespace = {"__name__": "__main__"}
    with tempfile.TemporaryDirectory() as work:
        os.chdir(work)
        sys.path.insert(0, work)
        for number, (code, expected) in enumerate(blocks(chapter), 1):
            saved = re.match(r"# file: (\S+)\n", code)
            if saved:  # the chapter presents this block as a file on disk
                compile(code, saved.group(1), "exec")
                Path(saved.group(1)).write_text(code)
                continue
            got = run(code, namespace)
            raised = re.search(r"^\w+(Error|Exception|Interrupt|Iteration)\b.*$", got.strip().split("\n")[-1] if got.strip() else "", re.M)
            if expected is None:
                if raised:
                    failures += 1
                    print(f"  block {number} raised: {got.strip().splitlines()[-1]}\n{code[:300]}")
                continue
            want = expected.rstrip("\n")
            have = got.rstrip("\n")
            if want.startswith("Traceback") or (raised and want.strip().split("\n")[-1] == have.strip().split("\n")[-1]):
                want, have = want.strip().split("\n")[-1], have.strip().split("\n")[-1]
            if want != have:
                failures += 1
                print(f"  block {number} output differs\n--- chapter says\n{want}\n--- program says\n{have}\n--- code\n{code[:400]}")
        sys.path.remove(work)
        os.chdir("/")
    return failures


if __name__ == "__main__":
    if len(sys.argv) < 2:
        sys.exit("Name a course, for example: python3 -I tools/content/run-examples.py ai-agents")
    course = ROOT / sys.argv[1]
    chapters = sorted(course.glob(f"{sys.argv[2] if len(sys.argv) > 2 else ''}*.md"))
    total = 0
    for chapter in chapters:
        count = sum(1 for _ in blocks(chapter))
        failed = check(chapter)
        total += failed
        print(f"{chapter.name}: {count} examples, {failed} failures")
    sys.exit(1 if total else 0)
