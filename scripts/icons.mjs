// Renders the app icons from the university mark. Run with `node scripts/icons.mjs`.
import sharp from 'sharp';

const mark = (radius, scale = 1) => `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="${radius}" fill="#0e5a43"/>
  <g transform="translate(32 32) scale(${scale}) translate(-32 -32)">
    <path d="M18 44V29a14 14 0 0 1 28 0v15h-8V29a6 6 0 0 0-12 0v15Z M15 48h34a2 2 0 0 1 0 4H15a2 2 0 0 1 0-4Z" fill="#fff"/>
  </g>
</svg>`;

const out = new URL('../public/icons/', import.meta.url).pathname;
const render = (svg, size, name) => sharp(Buffer.from(svg)).resize(size, size).png().toFile(`${out}${name}`);

await Promise.all([
  render(mark(16), 192, 'icon-192.png'),
  render(mark(16), 512, 'icon-512.png'),
  // Maskable and iOS icons are cropped by the system, so they are full-bleed.
  render(mark(0, 0.82), 512, 'icon-maskable-512.png'),
  render(mark(0, 0.9), 180, 'apple-touch-icon.png'),
]);
console.log('Icons written.');
