/** Chapter Markdown to HTML: lessons, callouts, diagrams, highlighted code and MathML. */
import hljs from 'highlight.js/lib/core';
import bash from 'highlight.js/lib/languages/bash';
import css from 'highlight.js/lib/languages/css';
import javascript from 'highlight.js/lib/languages/javascript';
import json from 'highlight.js/lib/languages/json';
import python from 'highlight.js/lib/languages/python';
import sql from 'highlight.js/lib/languages/sql';
import typescript from 'highlight.js/lib/languages/typescript';
import xml from 'highlight.js/lib/languages/xml';
import yaml from 'highlight.js/lib/languages/yaml';
import katex from 'katex';
import { Marked, type Tokens } from 'marked';
import { parse as parseYaml } from 'yaml';
import type { Section } from '../../src/data/library-types.ts';
import { escapeHtml, renderDiagram, type DiagramSpec } from './diagrams.ts';

for (const [name, language] of Object.entries({ bash, css, javascript, json, python, sql, typescript, xml, yaml })) {
  hljs.registerLanguage(name, language);
}

const callouts: Record<string, string> = {
  CASE: 'Case study',
  EXAMPLE: 'Worked example',
  PRACTICE: 'Try it',
  KEY: 'Key idea',
  NOTE: 'Note',
  WARNING: 'Watch out',
};

/** Headings that organise a chapter's end matter rather than teach a lesson. */
const endMatter = new Set(['Exercises', 'Summary']);

const slug = (text: string) =>
  text
    .toLowerCase()
    .replace(/&[a-z]+;/g, ' ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const math = (tex: string, display: boolean) =>
  katex.renderToString(tex.trim(), { displayMode: display, output: 'mathml', throwOnError: true });

export interface Rendered {
  html: string;
  sections: Section[];
  words: number;
  diagrams: number;
  tables: number;
  codeBlocks: number;
  cases: number;
}

export function renderMarkdown(source: string, chapter: number): Rendered {
  const sections: Section[] = [];
  const seen = new Set<string>();
  const count = { diagrams: 0, tables: 0, codeBlocks: 0, cases: 0, lessons: 0 };

  const marked = new Marked({ gfm: true });
  marked.use({
    extensions: [
      {
        name: 'callout',
        level: 'block',
        start: (src) => src.indexOf('> [!'),
        tokenizer(src) {
          const match = /^> \[!([A-Z]+)\]([^\n]*)\n((?:>[^\n]*(?:\n|$))*)/.exec(src);
          if (!match) return undefined;
          const kind = match[1]!;
          if (!callouts[kind]) throw new Error(`Unknown callout: ${kind}`);
          const tokens: Tokens.Generic[] = [];
          this.lexer.blockTokens(match[3]!.replace(/^> ?/gm, ''), tokens);
          return { type: 'callout', raw: match[0], kind, title: match[2]!.trim(), tokens };
        },
        renderer(token) {
          if (token.kind === 'CASE') count.cases += 1;
          const label = callouts[token.kind as string]!;
          const title = token.title ? `<p class="callout-title">${marked.parseInline(token.title as string)}</p>` : '';
          return `<aside class="callout callout-${String(token.kind).toLowerCase()}"><p class="callout-label">${label}</p>${title}${this.parser.parse(token.tokens ?? [])}</aside>\n`;
        },
      },
      {
        name: 'mathBlock',
        level: 'block',
        start: (src) => src.indexOf('$$'),
        tokenizer(src) {
          const match = /^\$\$([\s\S]+?)\$\$[ \t]*(?:\n+|$)/.exec(src);
          return match ? { type: 'mathBlock', raw: match[0], tex: match[1] } : undefined;
        },
        renderer: (token) => `<div class="math-block" tabindex="0">${math(token.tex as string, true)}</div>\n`,
      },
      {
        name: 'mathInline',
        level: 'inline',
        start: (src) => src.indexOf('\\('),
        tokenizer(src) {
          const match = /^\\\(([\s\S]+?)\\\)/.exec(src);
          return match ? { type: 'mathInline', raw: match[0], tex: match[1] } : undefined;
        },
        renderer: (token) => math(token.tex as string, false),
      },
    ],
    renderer: {
      heading({ tokens, depth }) {
        const inner = this.parser.parseInline(tokens);
        const text = inner.replace(/<[^>]+>/g, '');
        if (depth === 1) throw new Error(`Use ## for lessons; the chapter title comes from the frontmatter: ${text}`);
        let id = slug(text);
        while (seen.has(id)) id = `${id}-2`;
        seen.add(id);
        if (depth !== 2) return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
        if (endMatter.has(text)) {
          sections.push({ id, title: text });
          return `<h2 id="${id}" tabindex="-1">${inner}</h2>\n`;
        }
        count.lessons += 1;
        const number = `${chapter}.${count.lessons}`;
        sections.push({ id, title: text.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"'), number });
        return `<h2 id="${id}" tabindex="-1"><span class="lesson-number">${number}</span> ${inner}</h2>\n`;
      },
      code({ text, lang }) {
        if (lang === 'diagram') {
          count.diagrams += 1;
          return renderDiagram(parseYaml(text) as DiagramSpec, count.diagrams);
        }
        count.codeBlocks += 1;
        const language = lang && hljs.getLanguage(lang) ? lang : undefined;
        if (lang && !language && lang !== 'text') throw new Error(`Unsupported code language: ${lang}`);
        const html = language ? hljs.highlight(text, { language }).value : escapeHtml(text);
        const label = language ? ` data-language="${language}"` : '';
        return `<pre class="code"${label} tabindex="0"><code class="hljs">${html}\n</code></pre>\n`;
      },
      table(token) {
        count.tables += 1;
        // Three or more columns stack into one block per row on a narrow screen. Each cell then
        // carries its column's name, and the roles keep the table readable to assistive technology
        // whatever the layout.
        const inline = (content: Tokens.TableCell) => this.parser.parseInline(content.tokens);
        const labels = token.header.map((c) => inline(c).replace(/<[^>]+>/g, '').replace(/"/g, '&quot;'));
        // Columns of figures line up on the right, as they do in accounts.
        const figure = /^[\s\d.,%$+\-−–()×]*$/;
        const text = (cell: Tokens.TableCell) => cell.text.replace(/\*/g, '');
        const numeric = token.header.map(
          (_, i) => i > 0 && token.rows.every((row) => figure.test(text(row[i]!))) && token.rows.some((row) => text(row[i]!).trim()),
        );
        const align = (i: number) => (numeric[i] ? ' class="num"' : '');
        const head = token.header.map((c, i) => `<th scope="col" role="columnheader"${align(i)}>${inline(c)}</th>`).join('');
        const rows = token.rows
          .map((row) => `<tr role="row">${row.map((c, i) => `<td role="cell"${align(i)} data-label="${labels[i]}">${inline(c)}</td>`).join('')}</tr>`)
          .join('');
        // Tables of figures take only the room their figures need. A narrow one, such as a journal
        // entry or a comparison of years, stays a table on a phone; other tables of three or more
        // columns stack.
        const columns = token.header.length;
        const tight = columns >= 3 && numeric.filter(Boolean).length >= columns - 2;
        const layout = `${tight ? ' data-tight' : ''}${columns >= 3 && !(tight && columns <= 4) ? ' data-stack' : ''}`;
        return `<div class="table-wrap" tabindex="0" role="region" aria-label="Table ${count.tables}"><table role="table"${layout}><thead role="rowgroup"><tr role="row">${head}</tr></thead><tbody role="rowgroup">${rows}</tbody></table></div>\n`;
      },
      link({ href, tokens }) {
        const inner = this.parser.parseInline(tokens);
        if (!/^https:\/\//.test(href)) throw new Error(`Links must be https: ${href}`);
        return `<a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
      },
      image({ href }) {
        throw new Error(`Use a diagram instead of an image file: ${href}`);
      },
    },
  });

  const html = marked.parse(source, { async: false });
  return {
    html,
    sections,
    words: countWords(html),
    diagrams: count.diagrams,
    tables: count.tables,
    codeBlocks: count.codeBlocks,
    cases: count.cases,
  };
}

/** Words a student reads: prose, lists, tables and callouts, but not code, maths or figures. */
export function countWords(html: string): number {
  const prose = html
    .replace(/<(pre|figure|math)[\s>][\s\S]*?<\/\1>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/g, "'");
  return prose.match(/[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}
