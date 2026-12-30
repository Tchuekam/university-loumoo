/**
 * Runs every JavaScript and TypeScript example in a course and compares it with
 * the output the chapter prints.
 *
 *   node tools/content/run-examples.mjs <course-id> [chapter-number]
 *
 * A ```javascript or ```typescript block followed directly by a ```text block
 * must print exactly that text. An uncaught error appears as its "Name: message"
 * line. If the text holds "error TS", the TypeScript block must instead fail to
 * compile with exactly those errors. Every other TypeScript block must compile
 * in strict mode. Each block runs on its own.
 *
 * A first line of `// needs Node 26` only checks the syntax on an older Node, and
 * says so. A first line of `// file: name` writes the block to disk for later
 * blocks to import. A first line of `// browser` runs the block in a headless browser, on
 * the page given by the nearest ```xml block above it.
 *
 * This executes the code in the chapters, so read a chapter someone else wrote
 * before running it.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const tsc = join(root, 'node_modules/.bin/tsc');
const tscOptions = [
  '--noEmit', '--ignoreConfig', '--pretty', 'false', '--strict', '--target', 'es2025', '--module', 'nodenext',
  '--typeRoots', join(root, 'node_modules/@types'), '--types', 'node',
  '--allowImportingTsExtensions', '--erasableSyntaxOnly', '--moduleDetection', 'force',
];
const env = { ...process.env, NO_PROXY: '127.0.0.1,localhost', NODE_NO_WARNINGS: '1', TZ: 'Africa/Douala' };

const [course, only] = process.argv.slice(2);
if (!course) {
  console.error('Name a course, for example: node tools/content/run-examples.mjs javascript-typescript');
  process.exit(2);
}

function blocks(file) {
  const body = readFileSync(file, 'utf8').split('\n---\n').slice(1).join('\n---\n');
  const found = [...body.matchAll(/^```(\w*)[^\n]*\n(.*?)^```[ \t]*$/gms)];
  let page = '';
  const result = [];
  found.forEach((match, i) => {
    const [all, lang, code] = match;
    if (lang === 'xml') page = code;
    if (lang !== 'javascript' && lang !== 'typescript') return;
    const next = found[i + 1];
    const adjacent = next && next[1] === 'text' && !body.slice(match.index + all.length, next.index).trim();
    result.push({ lang, code, expected: adjacent ? next[2] : null, page });
  });
  return result;
}

const run = (command, args, cwd) => spawnSync(command, args, { cwd, env, encoding: 'utf8', timeout: 20_000 });

/** What a Node program printed, with an uncaught error shown as one line. */
function nodeOutput(file, cwd) {
  const { stdout, stderr, status, signal } = run(process.execPath, [file], cwd);
  if (signal) return { text: `${stdout}(stopped: ${signal})\n`, failed: true };
  if (status === 0) return { text: stdout, failed: false };
  const error = /^(?:Uncaught )?(?:[A-Z]\w*)?(?:Error|Exception)(?: \[\w+\])?: .*$/m.exec(stderr)?.[0];
  return { text: `${stdout}${error ?? stderr.trim().split('\n').slice(-3).join('\n')}\n`, failed: true };
}

let browser;
async function browserOutput(code, html) {
  if (!browser) {
    const { chromium } = createRequire(join(root, 'package.json'))('@playwright/test');
    browser = await chromium.launch();
  }
  const page = await browser.newPage();
  const lines = [];
  page.on('console', (message) => lines.push(message.text()));
  page.on('pageerror', (error) => lines.push(`${error.name}: ${error.message}`));
  await page.route('http://example.test/**', (route) =>
    route.fulfill({ contentType: 'text/html; charset=utf-8', body: html || '<!doctype html><title>Example</title>' }),
  );
  await page.goto('http://example.test/');
  try {
    await page.evaluate(`(async () => {\n${code}\n})()`);
  } catch (error) {
    lines.push(error.message.replace(/^page\.evaluate: /, '').split('\n')[0]);
  }
  await page.waitForTimeout(200);
  await page.close();
  return lines.map((line) => `${line}\n`).join('');
}

async function check(file) {
  const work = mkdtempSync(join(tmpdir(), 'examples-'));
  writeFileSync(join(work, 'package.json'), '{ "type": "module" }\n');
  let failures = 0;
  let total = 0;
  const report = (number, what, got, expected) => {
    failures += 1;
    console.log(`  block ${number}: ${what}`);
    if (expected !== undefined) console.log(`--- expected\n${expected.trimEnd()}\n--- got\n${got.trimEnd()}\n---`);
    else console.log(got.trimEnd());
  };

  for (const [index, { lang, code, expected, page }] of blocks(file).entries()) {
    const number = index + 1;
    const typed = lang === 'typescript';
    const saved = /^\/\/ file: (\S+)\n/.exec(code)?.[1];
    const inBrowser = code.startsWith('// browser');
    const name = saved ?? `block${number}.${typed ? 'ts' : 'js'}`;
    total += 1;
    writeFileSync(join(work, name), code);

    if (typed) {
      const compiled = run(tsc, [...tscOptions, name], work);
      const errors = [...compiled.stdout.matchAll(/error TS\d+: .*$/gm)].map((m) => m[0]);
      if (expected?.includes('error TS')) {
        if (errors.join('\n') !== expected.trimEnd()) report(number, 'compile errors differ', `${errors.join('\n')}`, expected);
        continue;
      }
      if (errors.length) {
        report(number, 'does not compile', errors.join('\n'));
        continue;
      }
    } else if (!inBrowser && /\.(c|m)?js$/.test(name) && !expected?.includes('SyntaxError')) {
      const parsed = run(process.execPath, ['--check', name], work);
      if (parsed.status !== 0) {
        report(number, 'does not parse', parsed.stderr);
        continue;
      }
    }
    if (saved) continue;
    const needs = Number(/^\/\/ needs Node (\d+)/.exec(code)?.[1] ?? 0);
    if (needs > Number(process.versions.node.split('.')[0])) {
      console.log(`  block ${number}: not run, needs Node ${needs}`);
      continue;
    }
    if (inBrowser && typed) continue; // checked by the compiler only
    const outcome = inBrowser ? { text: await browserOutput(code, page), failed: false } : nodeOutput(name, work);
    const got = outcome.text;
    if (expected === null) {
      // With no printed output to compare, the example only has to succeed.
      if (outcome.failed || /^(?:[A-Z]\w*)?(?:Error|Exception)\b/m.test(got)) report(number, 'raised an error', got);
      continue;
    }
    if (got.trimEnd() !== expected.trimEnd()) report(number, 'output differs', got, expected);
  }
  rmSync(work, { recursive: true, force: true });
  return { failures, total };
}

const dir = join(root, 'content/courses', course);
let failures = 0;
let total = 0;
for (const file of readdirSync(dir).filter((f) => /^\d\d-.*\.md$/.test(f) && (!only || f.startsWith(only))).sort()) {
  console.log(file);
  const result = await check(join(dir, file));
  failures += result.failures;
  total += result.total;
}
await browser?.close();
console.log(`${total} examples, ${failures} failures`);
process.exit(failures ? 1 : 0);
