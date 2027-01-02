/**
 * Generates the brand mark, favicons, and app icons from the source R monogram.
 * Run with: bun run brand
 */
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';

const root = resolve(import.meta.dir, '..');
const sourcePath = resolve(root, 'media/source/profile-logo.png');
const publicDir = resolve(root, 'public');
const brandDir = resolve(publicDir, 'brand');

await mkdir(brandDir, { recursive: true });

const source = sharp(sourcePath).trim();
const { data, info } = await source.greyscale().raw().toBuffer({ resolveWithObject: true });

// Build a transparent black mark where alpha comes from the original darkness.
const rgba = Buffer.alloc(info.width * info.height * 4);
for (let i = 0; i < info.width * info.height; i += 1) {
  const luminance = data[i] ?? 0;
  rgba[i * 4] = 13;
  rgba[i * 4 + 1] = 13;
  rgba[i * 4 + 2] = 13;
  rgba[i * 4 + 3] = Math.round(255 - (luminance / 255) * 255);
}

const mark = await sharp(rgba, {
  raw: { width: info.width, height: info.height, channels: 4 },
})
  .png()
  .toBuffer();

async function renderMark(size: number): Promise<Buffer> {
  return sharp(mark)
    .resize(size, size, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    })
    .png()
    .toBuffer();
}

const mark256 = await renderMark(256);
await writeFile(resolve(brandDir, 'r-mark.png'), mark256);
await writeFile(resolve(brandDir, 'r-mark-64.png'), await renderMark(64));
await writeFile(resolve(brandDir, 'r-mark-128.png'), await renderMark(128));

async function iconTile(size: number, markRatio: number): Promise<Buffer> {
  const glyphSize = Math.round(size * markRatio);
  const glyph = await renderMark(glyphSize);
  const left = Math.round((size - glyphSize) / 2);
  const top = Math.round((size - glyphSize) / 2);

  return sharp({
    create: {
      width: size,
      height: size,
      channels: 4,
      background: { r: 217, g: 243, b: 106, alpha: 1 },
    },
  })
    .composite([{ input: glyph, left, top }])
    .png()
    .toBuffer();
}

const icon32 = await iconTile(32, 0.66);
const icon48 = await iconTile(48, 0.66);
const icon180 = await iconTile(180, 0.64);
const icon192 = await iconTile(192, 0.64);
const icon512 = await iconTile(512, 0.64);

await writeFile(resolve(publicDir, 'favicon-32.png'), icon32);
await writeFile(resolve(publicDir, 'apple-touch-icon.png'), icon180);
await writeFile(resolve(publicDir, 'icon-192.png'), icon192);
await writeFile(resolve(publicDir, 'icon-512.png'), icon512);

// favicon.ico with an embedded 48×48 PNG.
const icoHeader = Buffer.from([0, 0, 1, 0, 1, 0]);
const icoEntry = Buffer.alloc(16);
icoEntry.writeUInt8(48, 0);
icoEntry.writeUInt8(48, 1);
icoEntry.writeUInt8(0, 2);
icoEntry.writeUInt8(0, 3);
icoEntry.writeUInt16LE(1, 4);
icoEntry.writeUInt16LE(32, 6);
icoEntry.writeUInt32LE(icon48.length, 8);
icoEntry.writeUInt32LE(22, 12);
await writeFile(resolve(publicDir, 'favicon.ico'), Buffer.concat([icoHeader, icoEntry, icon48]));

// favicon.svg wraps the transparent mark on the signature lime tile.
const markBase64 = (await renderMark(42)).toString('base64');
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" rx="14" fill="#d9f36a"/>
  <image href="data:image/png;base64,${markBase64}" x="11" y="11" width="42" height="42"/>
</svg>
`;
await writeFile(resolve(publicDir, 'favicon.svg'), faviconSvg);

const webmanifest = {
  id: '/',
  name: 'Ridho Tamma — Software Engineer',
  short_name: 'Ridho Tamma',
  description:
    'Portfolio of Ridho Tamma, a software engineer and full-stack developer based in Karawang, Indonesia.',
  lang: 'en',
  dir: 'ltr',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  background_color: '#ffffff',
  theme_color: '#ffffff',
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
};
await writeFile(
  resolve(publicDir, 'site.webmanifest'),
  `${JSON.stringify(webmanifest, null, 2)}\n`,
);

console.log('Brand assets generated: r-mark, favicons, app icons, webmanifest.');
