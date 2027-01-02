/**
 * Post-build cleanup for the static Netlify deployment:
 *  - publishes the prerendered `/404` page as a script-free `404.html`, so
 *    unknown URLs keep the design system without hydrating a mismatched route;
 *  - removes build-only helper pages from the publish directory;
 *  - removes modulepreload hints and defers hydration briefly on every
 *    prerendered page so critical CSS, fonts, and the LCP element paint before
 *    JavaScript parsing and hydration begin.
 */
import { readFile, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';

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

const HYDRATION_DELAY_MS = 150;

/** Defer client hydration until after the first paint window. */
function deferHydration(pageHtml: string): string {
  const moduleSrcs: string[] = [];
  let output = pageHtml.replace(/<link\b[^>]*\brel=["']modulepreload["'][^>]*>\s*/gi, '');
  output = output.replace(
    /<script\b([^>]*)\btype=["']module["']([^>]*)><\/script>/gi,
    (match, before: string, after: string) => {
      const attrs = `${before} ${after}`;
      const src = /\bsrc=["']([^"']+)["']/i.exec(attrs)?.[1];
      if (!src) return match;
      moduleSrcs.push(src);
      return '';
    },
  );
  if (moduleSrcs.length === 0) return output;

  const srcList = JSON.stringify(moduleSrcs).replace(/</g, '\\u003c');
  const loader = `<script>(function(){var srcs=${srcList};function load(){for(var i=0;i<srcs.length;i++){var s=document.createElement('script');s.type='module';s.src=srcs[i];document.body.appendChild(s);}}setTimeout(load,${HYDRATION_DELAY_MS});})();</script>`;
  return output.replace('</body>', `${loader}</body>`);
}

async function collectIndexFiles(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const entryPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await collectIndexFiles(entryPath)));
    } else if (entry.name === 'index.html') {
      files.push(entryPath);
    }
  }
  return files;
}

let deferredPages = 0;
for (const file of await collectIndexFiles(clientDir)) {
  const before = await readFile(file, 'utf8');
  const after = deferHydration(before);
  if (after !== before) {
    await writeFile(file, after);
    deferredPages += 1;
  }
}

console.log(
  `postbuild: wrote static dist/client/404.html and deferred hydration on ${deferredPages} pages`,
);
