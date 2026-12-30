/**
 * Turns a small YAML description into an accessible HTML diagram. HTML rather than
 * pictures, so text stays readable on a phone, reflows, and follows the theme.
 */

type Step = string | { label: string; detail?: string };
type TreeNode = string | { label: string; detail?: string; children?: TreeNode[] };
type Beat = { label: string; level: number; detail?: string };
export type Shot = 'wide' | 'full' | 'medium' | 'two' | 'over-shoulder' | 'close' | 'detail';
type Frame = { shot: Shot; action: string; sound?: string };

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
  | { type: 'arc'; axis: string; along?: string; beats: Beat[] }
  | { type: 'storyboard'; frames: Frame[] }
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

/** A story's shape: how high something (tension, fortune) runs at each beat. */
function arc(axis: string, along: string, beats: Beat[]): string {
  if (!axis) throw new Error('An arc needs a name for its vertical axis');
  if (!(beats?.length >= 3 && beats.length <= 9)) throw new Error('An arc needs between three and nine beats');
  for (const beat of beats) {
    if (!beat.label) throw new Error('Each arc beat needs a label');
    if (!(typeof beat.level === 'number' && beat.level >= 0 && beat.level <= 10)) throw new Error(`An arc level runs from 0 to 10: ${beat.label}`);
  }
  const width = 300;
  const height = 160;
  const x = (i: number) => Math.round(16 + (i * (width - 32)) / (beats.length - 1));
  const y = (level: number) => Math.round(14 + ((10 - level) * (height - 30)) / 10);
  // Level tangents at every beat, so the curve never rises above or dips below the values given.
  const curve = beats.slice(1).map((beat, i) => {
    const middle = Math.round((x(i) + x(i + 1)) / 2);
    return `C${middle} ${y(beats[i]!.level)} ${middle} ${y(beat.level)} ${x(i + 1)} ${y(beat.level)}`;
  });
  const dots = beats
    .map((beat, i) => `<circle cx="${x(i)}" cy="${y(beat.level)}" r="10"/><text x="${x(i)}" y="${y(beat.level)}">${i + 1}</text>`)
    .join('');
  const key = beats.map(
    (beat) =>
      `<b>${inline(beat.label)}</b><span class="visually-hidden">, ${inline(axis.toLowerCase())} ${beat.level} out of 10.</span>${beat.detail ? `<span>${inline(beat.detail)}</span>` : ''}`,
  );
  return `<p class="dg-axis" aria-hidden="true">↑ ${inline(axis)}</p><svg class="dg-arc" viewBox="0 0 ${width} ${height}" aria-hidden="true"><path class="dg-base" d="M6 ${height - 2}H${width - 6}"/><path class="dg-curve" d="M${x(0)} ${y(beats[0]!.level)}${curve.join('')}"/>${dots}</svg><p class="dg-axis dg-along" aria-hidden="true">${inline(along)} →</p>${list('ol', key, 'dg-beats')}`;
}

/** Schematic frames, 160 by 90, so that each shot size can be seen and not only named. */
const SHOTS: Record<Shot, { name: string; art: string }> = {
  wide: {
    name: 'Wide shot',
    art: '<path class="dg-ground" d="M0 68H160M98 68V42h38v26M106 50h8M120 50h8"/><circle cx="46" cy="50" r="4"/><path d="M41 68v-8a5 6 0 0 1 10 0v8z"/>',
  },
  full: {
    name: 'Full shot',
    art: '<path class="dg-ground" d="M0 84H160"/><circle cx="80" cy="18" r="9"/><path d="M66 56V42c0-9 6-13 14-13s14 4 14 13v14h-6v28h-6V60h-4v24h-6V56z"/>',
  },
  medium: {
    name: 'Medium shot',
    art: '<circle cx="80" cy="32" r="15"/><path d="M50 90c0-27 12-39 30-39s30 12 30 39z"/>',
  },
  two: {
    name: 'Two shot',
    art: '<circle cx="52" cy="35" r="12"/><path d="M28 90c0-25 9-38 24-38s24 13 24 38z"/><circle cx="108" cy="35" r="12"/><path d="M84 90c0-25 9-38 24-38s24 13 24 38z"/>',
  },
  'over-shoulder': {
    name: 'Over the shoulder',
    art: '<circle cx="106" cy="36" r="12"/><path d="M82 90c0-27 9-38 24-38s24 11 24 38z"/><path class="dg-near" d="M0 90c3-20 10-27 20-30a22 22 0 1 1 26-1c14 3 22 12 24 31z"/>',
  },
  close: {
    name: 'Close-up',
    art: '<circle cx="80" cy="42" r="31"/><path d="M26 90c8-13 30-17 54-17s46 4 54 17z"/><circle class="dg-eye" cx="69" cy="38" r="3.5"/><circle class="dg-eye" cx="91" cy="38" r="3.5"/>',
  },
  detail: {
    name: 'Detail shot',
    art: '<path d="M104 20l20 12v24l-20 12-20-12V32z"/><circle class="dg-eye" cx="104" cy="44" r="10"/><path class="dg-near" d="M-4 74l62-26c8-3 14 8 7 13l-20 12 36-8c9-1 11 11 2 14L20 98H-4z"/>',
  },
};

function storyboard(frames: Frame[]): string {
  if (!(frames?.length >= 2)) throw new Error('A storyboard needs at least two frames');
  const cells = frames.map((frame, i) => {
    const shot = SHOTS[frame.shot];
    if (!shot) throw new Error(`Unknown shot: ${frame.shot}`);
    if (!frame.action) throw new Error('Each storyboard frame needs an action');
    return `<svg class="dg-frame" viewBox="0 0 160 90" aria-hidden="true">${shot.art}</svg><b>${i + 1}. ${shot.name}</b><span>${inline(frame.action)}</span>${frame.sound ? `<span class="dg-sound">Sound: ${inline(frame.sound)}</span>` : ''}`;
  });
  return list('ol', cells, 'dg-board');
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
    case 'arc':
      return arc(spec.axis, spec.along ?? 'Story time', spec.beats);
    case 'storyboard':
      return storyboard(spec.frames);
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
