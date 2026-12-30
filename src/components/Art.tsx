/**
 * Cover art drawn in code: one family of shapes (the university's arch behind a
 * single motif), one palette per school. Used where there is no photograph.
 */
import type { CSSProperties, ReactNode } from 'react';
import type { CatalogItem, SchoolId } from '../data/types';
import { cx } from '../lib/cx';
import styles from './Art.module.css';
import { Photo } from './Photo';

interface Palette {
  ground: string;
  shape: string;
  line: string;
  accent: string;
}

const palettes: Record<SchoolId, Palette> = {
  computing: { ground: '#103a30', shape: '#1a4f40', line: '#a7dcc4', accent: '#efe2c6' },
  software: { ground: '#1f2723', shape: '#2d3a33', line: '#e7ede6', accent: '#c5d77e' },
  infrastructure: { ground: '#213743', shape: '#2e4b59', line: '#cfe3e6', accent: '#f0bf76' },
  business: { ground: '#7c3415', shape: '#924320', line: '#f8e7d8', accent: '#f2bf8a' },
  sales: { ground: '#eee2c6', shape: '#e3cf9f', line: '#3a2a0d', accent: '#a35a12' },
  marketing: { ground: '#a84a2c', shape: '#bb5c3b', line: '#fcefe7', accent: '#2a1912' },
  media: { ground: '#181613', shape: '#2b2722', line: '#f1e7d7', accent: '#e47b5b' },
  design: { ground: '#efe7d8', shape: '#e2d5bb', line: '#1f3a2f', accent: '#b4502f' },
  finance: { ground: '#172637', shape: '#213650', line: '#e8d7a8', accent: '#d9b35f' },
  leadership: { ground: '#324a2b', shape: '#41603a', line: '#eef1e3', accent: '#e8c37c' },
  health: { ground: '#0f4a52', shape: '#175c65', line: '#d5ecee', accent: '#f2bfa4' },
  engineering: { ground: '#3a3a2c', shape: '#4a4a37', line: '#f0ecd9', accent: '#e9a93d' },
  law: { ground: '#4a1f24', shape: '#5d2a30', line: '#f4e3dc', accent: '#d8a86a' },
};

/** Each motif is composed inside x 80..320, y 120..400 of a 400 by 500 frame. */
const motifs: Record<string, (p: Palette) => ReactNode> = {
  // A working loop: four stations joined by arrows around a goal.
  loop: ({ line, accent, ground }) => {
    const at = (deg: number, r = 102) => {
      const rad = (deg * Math.PI) / 180;
      return `${(200 + r * Math.cos(rad)).toFixed(1)} ${(262 + r * Math.sin(rad)).toFixed(1)}`;
    };
    const stations = [-90, 0, 90, 180];
    return (
      <>
        {stations.map((deg) => (
          <g key={deg}>
            <path d={`M ${at(deg + 17)} A 102 102 0 0 1 ${at(deg + 68)}`} fill="none" stroke={line} strokeWidth="3" strokeLinecap="round" />
            <polygon points={`${at(deg + 76)} ${at(deg + 66, 112)} ${at(deg + 66, 92)}`} fill={line} />
          </g>
        ))}
        {stations.map((deg) => {
          const [x, y] = at(deg).split(' ');
          return <circle key={deg} cx={x} cy={y} r="19" fill={deg === -90 ? accent : ground} stroke={deg === -90 ? accent : line} strokeWidth="3" />;
        })}
        <circle cx="200" cy="262" r="34" fill={accent} opacity="0.18" />
        <circle cx="200" cy="262" r="14" fill={accent} />
      </>
    );
  },
  indent: ({ line, accent }) =>
    [
      [0, 132, accent],
      [1, 168, line],
      [2, 104, line],
      [2, 144, line],
      [3, 76, accent],
      [1, 96, line],
      [0, 64, accent],
    ].map(([level, width, fill], i) => (
      <rect key={i} x={92 + (level as number) * 26} y={142 + i * 36} width={width} height="16" rx="8" fill={fill as string} />
    )),
  keyhole: ({ line, accent }) => (
    <>
      <g fill="none" stroke={line} strokeWidth="3">
        {[118, 88, 58].map((r) => (
          <path key={r} d={`M ${200 - r} 392 V 250 A ${r} ${r} 0 0 1 ${200 + r} 250 V 392`} />
        ))}
      </g>
      <circle cx="200" cy="254" r="22" fill={accent} />
      <path d="M 188 262 h 24 l 9 58 h -42 z" fill={accent} />
    </>
  ),
  sunrise: ({ line, accent }) => (
    <>
      <path d="M 112 300 a 88 88 0 0 1 176 0 z" fill={accent} />
      <g stroke={line} strokeWidth="3" strokeLinecap="round">
        {[-160, -130, -110, -90, -70, -50, -20].map((deg) => {
          const a = (deg * Math.PI) / 180;
          return (
            <line key={deg} x1={200 + 106 * Math.cos(a)} y1={300 + 106 * Math.sin(a)} x2={200 + 134 * Math.cos(a)} y2={300 + 134 * Math.sin(a)} />
          );
        })}
        <line x1="76" y1="301" x2="324" y2="301" />
        <line x1="108" y1="328" x2="292" y2="328" />
        <line x1="140" y1="352" x2="260" y2="352" />
        <line x1="174" y1="374" x2="226" y2="374" />
      </g>
    </>
  ),
  rings: ({ line, accent }) => (
    <>
      <circle cx="166" cy="244" r="84" fill="none" stroke={line} strokeWidth="16" />
      <circle cx="240" cy="288" r="84" fill="none" stroke={accent} strokeWidth="16" />
      <path d="M 166 160 a 84 84 0 0 1 84 84" fill="none" stroke={line} strokeWidth="16" />
    </>
  ),
  broadcast: ({ line, accent }) => (
    <>
      <g fill="none" stroke={line} strokeLinecap="round">
        {[64, 112, 160, 208].map((r, i) => (
          <path key={r} d={`M 112 ${368 - r} A ${r} ${r} 0 0 1 ${112 + r} 368`} strokeWidth={14 - i * 3} />
        ))}
      </g>
      <circle cx="112" cy="368" r="24" fill={accent} />
      <circle cx="259" cy="221" r="12" fill={accent} />
    </>
  ),
  arc: ({ line, accent }) => (
    <>
      <line x1="72" y1="362" x2="328" y2="362" stroke={line} strokeWidth="2" strokeDasharray="1 9" strokeLinecap="round" />
      <path d="M 72 342 C 130 334 170 298 248 172 C 272 228 292 290 328 304" fill="none" stroke={line} strokeWidth="4" strokeLinecap="round" />
      {[
        [72, 342],
        [142, 312],
        [328, 304],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="10" fill={line} />
      ))}
      <circle cx="248" cy="172" r="20" fill={accent} />
    </>
  ),
  blocks: ({ line, accent }) => (
    <>
      {[0, 1, 2].flatMap((row) =>
        [0, 1, 2].map((column) =>
          row === 0 && column === 2 ? null : (
            <rect key={`${row}-${column}`} x={98 + column * 72} y={160 + row * 72} width="60" height="60" rx="8" fill={row === 2 ? line : 'none'} stroke={line} strokeWidth="3" />
          ),
        ),
      )}
      <rect x="242" y="160" width="60" height="60" rx="8" fill="none" stroke={line} strokeWidth="2" strokeDasharray="4 6" />
      <rect x="258" y="124" width="60" height="60" rx="8" fill={accent} transform="rotate(10 288 154)" />
    </>
  ),
  ledger: ({ line, accent }) => (
    <>
      <g stroke={line} strokeLinecap="round">
        <line x1="84" y1="176" x2="316" y2="176" strokeWidth="5" />
        <line x1="200" y1="176" x2="200" y2="384" strokeWidth="5" />
        {[212, 244, 276, 308].map((y, i) => (
          <g key={y} strokeWidth="3">
            <line x1="98" y1={y} x2={176 - (i % 2) * 22} y2={y} />
            <line x1="222" y1={y} x2={300 - ((i + 1) % 3) * 16} y2={y} />
          </g>
        ))}
        <line x1="98" y1="344" x2="176" y2="344" strokeWidth="3" />
        <line x1="222" y1="344" x2="300" y2="344" strokeWidth="3" />
      </g>
      <rect x="96" y="360" width="82" height="14" rx="7" fill={accent} />
      <rect x="222" y="360" width="82" height="14" rx="7" fill={accent} />
    </>
  ),
  steps: ({ line, accent, shape }) => (
    <>
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={88 + i * 58} y={332 - i * 48} width="50" height={60 + i * 48} rx="6" fill={i === 3 ? line : shape} stroke={line} strokeWidth="3" />
      ))}
      <line x1="287" y1="188" x2="287" y2="120" stroke={line} strokeWidth="4" strokeLinecap="round" />
      <path d="M 289 122 l 44 15 l -44 17 z" fill={accent} />
    </>
  ),
};

const schoolMotifs: Record<SchoolId, string> = {
  computing: 'loop',
  software: 'indent',
  infrastructure: 'keyhole',
  business: 'sunrise',
  sales: 'rings',
  marketing: 'broadcast',
  media: 'arc',
  design: 'blocks',
  finance: 'ledger',
  leadership: 'steps',
  health: 'loop',
  engineering: 'sunrise',
  law: 'keyhole',
};

export const paletteFor = (school: SchoolId): Palette => palettes[school];

interface ArtProps {
  school: SchoolId;
  motif?: string;
  ratio?: number;
  /** Small course code in the corner; only worth it on large covers. */
  mark?: string;
  fit?: 'slice' | 'meet';
  className?: string;
  style?: CSSProperties;
}

export function Art({ school, motif, ratio = 4 / 5, mark, fit = 'slice', className, style }: ArtProps) {
  const palette = palettes[school];
  const draw = motifs[motif ?? ''] ?? motifs[schoolMotifs[school]]!;
  return (
    <span className={cx(styles.art, className)} style={{ aspectRatio: String(ratio), background: palette.ground, ...style }}>
      <svg viewBox="0 0 400 500" preserveAspectRatio={`xMidYMid ${fit}`} aria-hidden focusable="false">
        <path d="M 48 520 V 244 A 152 152 0 0 1 352 244 V 520 Z" fill={palette.shape} />
        {draw(palette)}
        {mark && (
          <text x="200" y="436" textAnchor="middle" fill={palette.line} className={styles.mark}>
            {mark}
          </text>
        )}
      </svg>
    </span>
  );
}

/** The picture for any catalogue item: its photograph, or its drawn cover. */
export function ItemImage({ item, ratio, sizes, priority, className }: { item: CatalogItem; ratio?: number; sizes: string; priority?: boolean; className?: string }) {
  if (item.image) return <Photo id={item.image} ratio={ratio} sizes={sizes} priority={priority} alt="" className={className} />;
  if (item.kind === 'course' && item.format === 'library') {
    return <Art school={item.school} motif={item.motif} ratio={ratio} className={className} />;
  }
  if (item.kind === 'school') return <Art school={item.id} ratio={ratio} className={className} />;
  return null;
}
