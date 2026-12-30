/**
 * Code 39, the barcode format most library and lab scanners read.
 * Each character is nine elements (bar, space, bar…), three of them wide.
 */
export const CODE39: Record<string, string> = {
  '0': 'nnnwwnwnn', '1': 'wnnwnnnnw', '2': 'nnwwnnnnw', '3': 'wnwwnnnnn', '4': 'nnnwwnnnw',
  '5': 'wnnwwnnnn', '6': 'nnwwwnnnn', '7': 'nnnwnnwnw', '8': 'wnnwnnwnn', '9': 'nnwwnnwnn',
  A: 'wnnnnwnnw', B: 'nnwnnwnnw', C: 'wnwnnwnnn', D: 'nnnnwwnnw', E: 'wnnnwwnnn',
  F: 'nnwnwwnnn', G: 'nnnnnwwnw', H: 'wnnnnwwnn', I: 'nnwnnwwnn', J: 'nnnnwwwnn',
  K: 'wnnnnnnww', L: 'nnwnnnnww', M: 'wnwnnnnwn', N: 'nnnnwnnww', O: 'wnnnwnnwn',
  P: 'nnwnwnnwn', Q: 'nnnnnnwww', R: 'wnnnnnwwn', S: 'nnwnnnwwn', T: 'nnnnwnwwn',
  U: 'wwnnnnnnw', V: 'nwwnnnnnw', W: 'wwwnnnnnn', X: 'nwnnwnnnw', Y: 'wwnnwnnnn',
  Z: 'nwwnwnnnn', '-': 'nwnnnnwnw', '.': 'wwnnnnwnn', ' ': 'nwwnnnwnn', '*': 'nwnnwnwnn',
};

export interface Bar {
  x: number;
  width: number;
}

/** Returns the black bars in narrow-module units, start and stop included. */
export function code39(value: string): { bars: Bar[]; width: number } {
  const text = `*${value.toUpperCase().replace(/[^0-9A-Z\-. ]/g, '')}*`;
  const bars: Bar[] = [];
  let x = 0;
  for (const char of text) {
    const pattern = CODE39[char]!;
    for (let i = 0; i < pattern.length; i += 1) {
      const width = pattern[i] === 'w' ? 3 : 1;
      if (i % 2 === 0) bars.push({ x, width });
      x += width;
    }
    x += 1; // gap between characters
  }
  return { bars, width: x - 1 };
}
