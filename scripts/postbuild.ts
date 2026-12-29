/**
 * Post-build cleanup for the static Netlify deployment:
 *  - publishes the prerendered `/404` page as a script-free `404.html`, so
 *    unknown URLs keep the design system without hydrating a mismatched route;
 *  - removes build-only helper pages from the publish directory.
 */
import { readFile, rm, stat, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const clientDir = resolve(import.meta.dir, '../dist/client');
const notFoundDir = resolve(clientDir, '404');
const notFoundHtml = resolve(notFoundDir, 'index.html');
const target = resolve(clientDir, '404.html');

const info = await stat(notFoundHtml).catch(() => null);
if (!info?.isFile()) {
  throw new Error('Expected prerendered 404 page at dist/client/404/index.html');
}

const html = await readFile(notFoundHtml, 'utf8');
// The 404 shell is served for any unknown URL; stripping the app bundle keeps
// the markup static and avoids hydrating a route that does not match /404.
const staticHtml = html
  .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '')
  .replace(/<link rel="modulepreload"[^>]*>/gi, '')
  .replace(/<link rel="canonical"[^>]*>/gi, '');

await writeFile(target, staticHtml);
await rm(notFoundDir, { recursive: true, force: true });

console.log('postbuild: wrote static dist/client/404.html');
