import { describe, expect, it } from 'vitest';
import { CODE39, code39 } from '../src/lib/barcode';
import { formatBytes, toCalendar } from '../src/lib/files';

describe('code39', () => {
  it('uses nine elements with exactly three wide ones for every character', () => {
    for (const [char, pattern] of Object.entries(CODE39)) {
      expect(pattern, char).toHaveLength(9);
      expect([...pattern].filter((p) => p === 'w'), char).toHaveLength(3);
    }
    expect(new Set(Object.values(CODE39)).size).toBe(Object.keys(CODE39).length);
  });

  it('wraps the value in start and stop characters', () => {
    const { bars, width } = code39('A');
    expect(bars).toHaveLength(15); // three characters, five bars each
    expect(width).toBe(3 * 15 + 2); // 15 modules per character plus two gaps
  });

  it('drops characters it cannot encode', () => {
    expect(code39('lu-25#').bars).toEqual(code39('LU-25').bars);
  });
});

describe('toCalendar', () => {
  const file = toCalendar(
    [{ uid: 'a', title: 'Law; ethics, and more', start: new Date(2027, 0, 4, 9, 0), end: new Date(2027, 0, 4, 10, 30), location: 'Room 1', weeks: 12 }],
    new Date(2026, 11, 30, 8, 0),
  );

  it('writes local times, escapes text and repeats weekly', () => {
    expect(file).toContain('DTSTART:20270104T090000\r\n');
    expect(file).toContain('DTEND:20270104T103000\r\n');
    expect(file).toContain('SUMMARY:Law\\; ethics\\, and more\r\n');
    expect(file).toContain('RRULE:FREQ=WEEKLY;COUNT=12\r\n');
    expect(file.startsWith('BEGIN:VCALENDAR')).toBe(true);
    expect(file.endsWith('END:VCALENDAR\r\n')).toBe(true);
  });
});

describe('formatBytes', () => {
  it('picks a readable unit', () => {
    expect([formatBytes(12), formatBytes(48_000), formatBytes(3_500_000)]).toEqual(['12 B', '47 KB', '3.3 MB']);
  });
});
