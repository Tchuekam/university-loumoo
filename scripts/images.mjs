// Builds the responsive image set used by the app.
//
//   npm run images
//
// Masters live in assets/photos/. Each entry below produces WebP variants in
// src/assets/img/ and a typed manifest in src/data/images.gen.ts. To swap in
// real photography, replace a master (keep the file name) and run the script.

import { mkdir, readdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const masters = path.join(root, 'assets', 'photos');
const outDir = path.join(root, 'src', 'assets', 'img');
const manifestFile = path.join(root, 'src', 'data', 'images.gen.ts');

const WIDTHS = [360, 640, 960, 1376];

/**
 * crop: optional [left, top, width, height] in master pixels, for detail shots.
 * focus: CSS object-position used when a layout crops the image further.
 */
const entries = [
  { id: 'courtyard', src: 'courtyard', focus: '55% 45%', alt: 'Brick arcades around a sunlit campus courtyard with a tall plane tree' },
  { id: 'library', src: 'library', focus: '50% 70%', alt: 'Long reading room with green lamps, oak tables and two floors of books' },
  { id: 'studio', src: 'studio', focus: '45% 65%', alt: 'Architecture studio tables covered in scale models and drawings' },
  { id: 'computing', src: 'computing', focus: '55% 55%', alt: 'Evening desk with two screens of code below a hand-drawn network diagram' },
  { id: 'health', src: 'health', focus: '45% 65%', alt: 'Teaching lab bench with a microscope, heart model and stethoscope' },
  { id: 'solar', src: 'solar', focus: '55% 60%', alt: 'Rows of solar panels on a campus roof at sunrise' },
  { id: 'startup', src: 'startup', focus: '50% 60%', alt: 'Round table with sketched wireframes, notebooks and coffee' },
  { id: 'law', src: 'law', focus: '40% 60%', alt: 'Wood-panelled moot court with lecterns and law books' },
  { id: 'lecture', src: 'lecture', focus: '50% 55%', alt: 'Curved lecture theatre with green seats and a lit lectern' },

  { id: 'lamp', src: 'library', crop: [250, 650, 470, 500], alt: 'Green reading lamp beside two open books' },
  { id: 'canopy', src: 'courtyard', crop: [330, 0, 598, 750], alt: 'Plane tree canopy against warm brick' },
  { id: 'arches', src: 'courtyard', crop: [0, 280, 470, 680], alt: 'A run of brick arches in late light' },
  { id: 'models', src: 'studio', crop: [0, 570, 700, 610], alt: 'White and balsa architectural models on a drawing table' },
  { id: 'drawings', src: 'studio', crop: [330, 330, 560, 560], alt: 'Drawings pinned above adjustable studio lamps' },
  { id: 'network', src: 'computing', crop: [440, 70, 544, 730], alt: 'Neural network sketched on a whiteboard above two screens of code' },
  { id: 'keyboard', src: 'computing', crop: [185, 440, 600, 560], alt: 'Notebook, mug and keyboard under a desk lamp' },
  { id: 'microscope', src: 'health', crop: [180, 430, 520, 560], alt: 'Binocular microscope on a pale lab bench' },
  { id: 'instruments', src: 'solar', crop: [320, 440, 620, 450], alt: 'Tool bag and multimeters beside solar panels' },
  { id: 'wireframes', src: 'startup', crop: [240, 520, 600, 450], alt: 'Notebook of product sketches next to a coffee' },
  { id: 'gavel', src: 'law', crop: [170, 500, 480, 500], alt: 'Gavel and leather-bound books on a lectern' },
  { id: 'stage', src: 'lecture', crop: [390, 150, 600, 600], alt: 'Spotlit lectern on a timber stage' },
];

async function placeholder(input) {
  const buf = await input.clone().resize({ width: 24 }).blur(1).webp({ quality: 40 }).toBuffer();
  return `data:image/webp;base64,${buf.toString('base64')}`;
}

async function main() {
  await rm(outDir, { recursive: true, force: true });
  await mkdir(outDir, { recursive: true });

  const imports = [];
  const records = [];

  for (const entry of entries) {
    const master = path.join(masters, `${entry.src}.webp`);
    let pipeline = sharp(master);
    if (entry.crop) {
      const [left, top, width, height] = entry.crop;
      pipeline = sharp(await pipeline.extract({ left, top, width, height }).toBuffer());
    }
    const { width, height } = await pipeline.metadata();
    const widths = [...new Set(WIDTHS.map((w) => Math.min(w, width)))].sort((a, b) => a - b);

    const srcSet = [];
    for (const w of widths) {
      const file = `${entry.id}-${w}.webp`;
      await pipeline.clone().resize({ width: w }).webp({ quality: 76, effort: 6 }).toFile(path.join(outDir, file));
      const binding = `${entry.id}${w}`;
      imports.push(`import ${binding} from '../assets/img/${file}';`);
      srcSet.push([binding, w]);
    }

    const fallback = (srcSet.find(([, w]) => w >= 640) ?? srcSet.at(-1))[0];
    records.push(`  ${entry.id}: {
    alt: ${JSON.stringify(entry.alt)},
    width: ${width},
    height: ${height},
    focus: ${JSON.stringify(entry.focus ?? '50% 50%')},
    scene: ${JSON.stringify(entry.src)},
    src: ${fallback},
    srcSet: \`${srcSet.map(([b, w]) => `\${${b}} ${w}w`).join(', ')}\`,
    placeholder: ${JSON.stringify(await placeholder(pipeline))},
  },`);
  }

  const manifest = `// Generated by scripts/images.mjs. Do not edit by hand.
${imports.join('\n')}

export interface ImageAsset {
  alt: string;
  width: number;
  height: number;
  focus: string;
  /** The photograph a crop was cut from: crops of one scene look alike. */
  scene: string;
  src: string;
  srcSet: string;
  placeholder: string;
}

export const images = {
${records.join('\n')}
} satisfies Record<string, ImageAsset>;

export type ImageId = keyof typeof images;
`;

  await writeFile(manifestFile, manifest);
  const files = await readdir(outDir);
  console.log(`Wrote ${files.length} image files and ${records.length} manifest entries.`);
}

await main();
