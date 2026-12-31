import { describe, expect, it } from 'vitest';
import { renderDiagram } from '../tools/content/diagrams';

describe('story arc', () => {
  const beats = [
    { label: 'Calm', level: 2 },
    { label: 'Trouble', level: 9, detail: 'The engine stops.' },
    { label: 'Settled', level: 3 },
  ];

  it('numbers each beat on the curve and describes it in words', () => {
    const html = renderDiagram({ type: 'arc', axis: 'Tension', caption: 'A shape.', beats }, 1);
    expect(html.match(/<circle /g)).toHaveLength(3);
    expect(html).toContain('tension 9 out of 10');
    expect(html).toContain('The engine stops.');
    expect(html).toContain('<b>Figure 1.</b> A shape.');
  });

  it('refuses a level off the scale', () => {
    expect(() => renderDiagram({ type: 'arc', axis: 'Tension', caption: 'x', beats: [...beats, { label: 'Off', level: 11 }] }, 1)).toThrow('0 to 10');
  });
});

describe('storyboard', () => {
  it('draws each shot and states what happens in it', () => {
    const html = renderDiagram(
      {
        type: 'storyboard',
        caption: 'Two frames.',
        frames: [
          { shot: 'wide', action: 'The road at dawn', sound: 'Traffic' },
          { shot: 'close', action: 'Her face' },
        ],
      },
      2,
    );
    expect(html.match(/<svg class="dg-frame"/g)).toHaveLength(2);
    expect(html).toContain('1. Wide shot');
    expect(html).toContain('Sound: Traffic');
    expect(html).toContain('2. Close-up');
  });

  it('refuses a shot it cannot draw', () => {
    const frames = [{ shot: 'wide' as const, action: 'a' }, { shot: 'aerial' as never, action: 'b' }];
    expect(() => renderDiagram({ type: 'storyboard', caption: 'x', frames }, 1)).toThrow('Unknown shot');
  });
});
