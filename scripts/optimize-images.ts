/**
 * Builds responsive AVIF / WebP / JPEG variants for every project screenshot.
 * Source screenshots live in `media/source/images/`. Output is committed under
 * `public/images/projects/` so production builds never need to re-encode images.
 *
 * Run with: bun run images
 */
import { mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import sharp from 'sharp';
import { projects } from '../src/content/projects';

const root = resolve(import.meta.dir, '..');
const sourceDir = resolve(root, 'media/source/images');
const outputDir = resolve(root, 'public/images/projects');
const widths = [480, 960, 1440] as const;

await mkdir(outputDir, { recursive: true });

const jobs: Array<() => Promise<void>> = [];

for (const project of projects) {
  const sourcePath = resolve(sourceDir, `${project.slug}.png`);

  for (const width of widths) {
    const pipeline = () =>
      sharp(sourcePath).resize({ width, withoutEnlargement: true }).toColorspace('srgb');

    jobs.push(async () => {
      const base = resolve(outputDir, `${project.slug}-${width}`);
      await Promise.all([
        pipeline()
          .avif({ quality: 52, effort: 4, chromaSubsampling: '4:2:0' })
          .toFile(`${base}.avif`),
        pipeline().webp({ quality: 78, effort: 4 }).toFile(`${base}.webp`),
        pipeline().jpeg({ quality: 80, mozjpeg: true }).toFile(`${base}.jpg`),
      ]);
    });
  }
}

const concurrency = 6;
let cursor = 0;
async function worker() {
  while (cursor < jobs.length) {
    const job = jobs[cursor];
    cursor += 1;
    if (job) await job();
  }
}

const started = Date.now();
await Promise.all(Array.from({ length: concurrency }, () => worker()));

let totalBytes = 0;
let fileCount = 0;
for (const project of projects) {
  for (const width of widths) {
    for (const ext of ['avif', 'webp', 'jpg']) {
      const info = await stat(resolve(outputDir, `${project.slug}-${width}.${ext}`));
      totalBytes += info.size;
      fileCount += 1;
    }
  }
}

console.log(
  `Optimized ${projects.length} projects → ${fileCount} files (${(totalBytes / 1024 / 1024).toFixed(1)} MB) in ${((Date.now() - started) / 1000).toFixed(1)}s`,
);
