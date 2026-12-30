/**
 * Turns a small YAML description into an accessible HTML diagram. HTML rather than
 * pictures, so text stays readable on a phone, reflows, and follows the theme.
 */

type Step = string | { label: string; detail?: string };
type TreeNode = string | { label: string; detail?: string; children?: TreeNode[] };

export type DiagramSpec = { caption: string; title?: string } & (
  | { type: 'flow'; steps: Step[] }
  | { type: 'cycle'; steps: Step[] }
  | { type: 'layers'; layers: { label: string; detail?: string; items?: string[] }[] }
  | { type: 'matrix'; x: string; y: string; columns: [string, string]; rows: [string, string]; cells: Step[] }
  | { type: 'tree'; root: TreeNode }
  | { type: 'sequence'; messages: { from: string; to: string; label: string }[] }
  | { type: 'columns'; columns: { title: string; items: string[] }[] }
  | { type: 'timeline'; events: { time: string; label: string; detail?: string }[] }
  | { type: 'funnel'; stages: Step[] }
  | { type: 'network'; layers: number[]; labels: string[] }
  | { type: 'trace'; turns: { who: string; say?: string; call?: string; result?: string }[] }
);

export const escapeHtml = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Labels may use `code`, *emphasis* and nothing else. */
const inline = (text: unknown) =>
  escapeHtml(String(text))
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function box(step: Step, className = 'dg-node'): string {
  const { label, detail } = typeof step === 'string' ? { label: step, detail: undefined } : step;
  if (!label) throw new Error('A diagram box needs a label');
  return `<span class="${className}"><b>${inline(label)}</b>${detail ? `<span>${inline(detail)}</span>` : ''}</span>`;
}

const list = (tag: 'ol' | 'ul', items: string[], className: string) =>
  `<${tag} class="${className}">${items.map((i) => `<li>${i}</li>`).join('')}</${tag}>`;

function tree(node: TreeNode): string {
  const own = box(typeof node === 'string' ? node : { label: node.label, detail: node.detail });
  const children = typeof node === 'string' ? undefined : node.children;
  return children?.length ? `${own}${list('ul', children.map(tree), 'dg-branch')}` : own;
}

/** Small feed-forward network: the one diagram that has to be drawn, not laid out. */
function network(layers: number[], labels: string[]): string {
  const width = 360;
  const height = 220;
  const x = (layer: number) => 40 + (layer * (width - 80)) / (layers.length - 1);
  const y = (i: number, count: number) => ((i + 1) * (height - 40)) / (count + 1) + 4;
  let lines = '';
  let nodes = '';
  layers.forEach((count, l) => {
    for (let i = 0; i < count; i += 1) {
      const next = layers[l + 1];
      for (let j = 0; next !== undefined && j < next; j += 1) {
        lines += `<line x1="${x(l)}" y1="${y(i, count)}" x2="${x(l + 1)}" y2="${y(j, next)}"/>`;
      }
      nodes += `<circle cx="${x(l)}" cy="${y(i, count)}" r="10"/>`;
    }
  });
  const text = labels.map((label, l) => `<text x="${x(l)}" y="${height - 8}">${escapeHtml(label)}</text>`).join('');
  const described = layers.map((count, l) => `${count} ${labels[l] ?? 'units'}`).join(', ');
  return `<svg class="dg-net" viewBox="0 0 ${width} ${height}" role="img" aria-label="A network with ${escapeHtml(described)}"><g class="dg-links">${lines}</g><g class="dg-units">${nodes}</g>${text}</svg>`;
}

function body(spec: DiagramSpec): string {
  switch (spec.type) {
    case 'flow':
      return list('ol', spec.steps.map((s) => box(s)), 'dg-steps');
    case 'cycle': {
      const first = spec.steps[0]!;
      const name = typeof first === 'string' ? first : first.label;
      return `${list('ol', spec.steps.map((s) => box(s)), 'dg-steps')}<p class="dg-return">Then round again: ${inline(name.charAt(0).toLowerCase() + name.slice(1))}</p>`;
    }
    case 'layers':
      return list(
        'ol',
        spec.layers.map(
          (layer) =>
            `${box({ label: layer.label, detail: layer.detail })}${layer.items ? list('ul', layer.items.map(inline), 'dg-chips') : ''}`,
        ),
        'dg-stack',
      );
    case 'matrix': {
      if (spec.cells.length !== 4) throw new Error('A matrix needs four cells, row by row');
      const cell = (i: number) => `<td>${box(spec.cells[i]!)}</td>`;
      return `<table class="dg-grid"><caption class="visually-hidden">${inline(spec.y)} against ${inline(spec.x)}</caption><thead><tr><th scope="col"><span>${inline(spec.y)} / ${inline(spec.x)}</span></th><th scope="col">${inline(spec.columns[0])}</th><th scope="col">${inline(spec.columns[1])}</th></tr></thead><tbody><tr><th scope="row">${inline(spec.rows[0])}</th>${cell(0)}${cell(1)}</tr><tr><th scope="row">${inline(spec.rows[1])}</th>${cell(2)}${cell(3)}</tr></tbody></table><p class="dg-axes" aria-hidden="true">Rows: ${inline(spec.y)}<br>Columns: ${inline(spec.x)}</p>`;
    }
    case 'tree':
      return `<div class="dg-tree">${tree(spec.root)}</div>`;
    case 'sequence':
      return list(
        'ol',
        spec.messages.map(
          (m) =>
            `<span class="dg-ends"><span class="dg-actor">${inline(m.from)}</span><span class="dg-arrow" aria-hidden="true"></span><span class="visually-hidden"> to </span><span class="dg-actor">${inline(m.to)}</span></span><span class="dg-message">${inline(m.label)}</span>`,
        ),
        'dg-sequence',
      );
    case 'columns':
      return `<div class="dg-columns">${spec.columns
        .map((c) => `<div><b>${inline(c.title)}</b>${list('ul', c.items.map(inline), 'dg-list')}</div>`)
        .join('')}</div>`;
    case 'timeline':
      return list(
        'ol',
        spec.events.map((e) => `<span class="dg-time">${inline(e.time)}</span>${box({ label: e.label, detail: e.detail }, 'dg-event')}`),
        'dg-timeline',
      );
    case 'funnel':
      return list('ol', spec.stages.map((s) => box(s)), 'dg-funnel');
    case 'network':
      if (spec.layers.length !== spec.labels.length) throw new Error('A network needs one label per layer');
      return network(spec.layers, spec.labels);
    case 'trace':
      // A run as it happens: speech in prose, tool calls and results in monospace.
      return list(
        'ol',
        spec.turns.map((t) => {
          if (!t.who || [t.say, t.call, t.result].filter(Boolean).length !== 1) throw new Error('A trace turn needs a speaker and one of say, call or result');
          const body = t.say ? `<p>${inline(t.say)}</p>` : `<pre class="dg-mono">${escapeHtml((t.call ?? t.result)!.trimEnd())}</pre>`;
          return `<span class="dg-who">${escapeHtml(t.who)}${t.call ? ' calls' : t.result ? ' returns' : ''}</span>${body}`;
        }),
        'dg-turns',
      );
    default:
      throw new Error(`Unknown diagram type: ${(spec as { type: string }).type}`);
  }
}

export function renderDiagram(spec: DiagramSpec, figure: number): string {
  if (!spec?.caption) throw new Error('A diagram needs a caption');
  const title = spec.title ? `<p class="dg-title">${inline(spec.title)}</p>` : '';
  return `<figure class="dg kind-${spec.type}">${title}${body(spec)}<figcaption><b>Figure ${figure}.</b> ${inline(spec.caption)}</figcaption></figure>\n`;
}
