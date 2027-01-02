import type { Buffer } from 'node:buffer';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';
import { brotliCompressSync, constants as zlibConstants, gzipSync } from 'node:zlib';

/**
 * Production static server for the prerendered portfolio.
 * Mirrors Netlify's pretty-URL behaviour: /about → /about/index.html,
 * missing paths → 404.html with a 404 status.
 */
const port = Number(Bun.env.PORT ?? 3000);
const distDir = resolve(import.meta.dir, 'dist/client');

const securityHeaders: Record<string, string> = {
  'x-content-type-options': 'nosniff',
  'referrer-policy': 'strict-origin-when-cross-origin',
  'x-frame-options': 'DENY',
  'permissions-policy': 'camera=(), microphone=(), geolocation=()',
};

async function isFile(path: string): Promise<boolean> {
  const info = await stat(path).catch(() => null);
  return Boolean(info?.isFile());
}

async function resolvePath(pathname: string): Promise<{ file: string; status: number } | null> {
  let decoded: string;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  if (decoded.includes('\0')) return null;
  const relative = decoded.replace(/^[/\\]+/, '');
  const candidate = resolve(distDir, relative);

  if (candidate !== distDir && !candidate.startsWith(distDir + sep)) return null;

  const attempts = [
    candidate,
    join(candidate, 'index.html'),
    ...(/\.[a-z0-9]+$/i.test(relative) ? [] : [`${candidate}.html`]),
  ];

  for (const attempt of attempts) {
    if (await isFile(attempt)) return { file: attempt, status: 200 };
  }

  return null;
}

function cacheControl(file: string): string {
  if (file.endsWith('.html')) return 'public, max-age=0, must-revalidate';
  if (file.includes(`${sep}assets${sep}`)) return 'public, max-age=31536000, immutable';
  if (file.includes(`${sep}fonts${sep}`) || file.includes(`${sep}images${sep}`)) {
    return 'public, max-age=31536000, immutable';
  }
  if (
    file.includes(`${sep}brand${sep}`) ||
    file.includes(`${sep}logos${sep}`) ||
    file.includes(`${sep}illustrations${sep}`) ||
    file.includes(`${sep}og${sep}`)
  ) {
    return 'public, max-age=604800';
  }
  return 'public, max-age=3600';
}

const compressibleExtensions = new Set([
  '.html',
  '.css',
  '.js',
  '.mjs',
  '.json',
  '.svg',
  '.xml',
  '.txt',
  '.webmanifest',
]);

type EncodedAsset = { encoding: 'br' | 'gzip'; body: Buffer };
const encodedCache = new Map<string, EncodedAsset>();

async function encodedAsset(file: string, encoding: 'br' | 'gzip'): Promise<EncodedAsset> {
  const cacheKey = `${file}:${encoding}`;
  const cached = encodedCache.get(cacheKey);
  if (cached) return cached;

  const source = await readFile(file);
  const body =
    encoding === 'br'
      ? brotliCompressSync(source, {
          params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 5 },
        })
      : gzipSync(source, { level: 6 });
  const result = { encoding, body };
  encodedCache.set(cacheKey, result);
  return result;
}

function preferredEncoding(request: Request, file: string): 'br' | 'gzip' | null {
  const ext = file.slice(file.lastIndexOf('.'));
  if (!compressibleExtensions.has(ext)) return null;
  const accept = request.headers.get('accept-encoding') ?? '';
  return /\bbr\b/.test(accept) ? 'br' : /\bgzip\b/.test(accept) ? 'gzip' : null;
}

const notFoundFile = join(distDir, '404.html');

const server = Bun.serve({
  port,
  async fetch(request) {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response('Method not allowed', {
        status: 405,
        headers: { allow: 'GET, HEAD' },
      });
    }

    const url = new URL(request.url);
    const resolved = await resolvePath(url.pathname);

    let file = resolved?.file ?? null;
    let status = resolved?.status ?? 404;

    if (!file) {
      if (await isFile(notFoundFile)) {
        file = notFoundFile;
        status = 404;
      } else {
        return new Response('Not found', {
          status: 404,
          headers: { 'content-type': 'text/plain; charset=utf-8', ...securityHeaders },
        });
      }
    }

    const headers = new Headers({
      ...securityHeaders,
      'cache-control': status === 404 ? 'no-cache' : cacheControl(file),
    });

    const encoding = status === 404 ? null : preferredEncoding(request, file);
    if (encoding) {
      const asset = await encodedAsset(file, encoding);
      headers.set('content-encoding', encoding);
      headers.set('vary', 'Accept-Encoding');
      headers.set('content-type', Bun.file(file).type);
      return new Response(request.method === 'HEAD' ? null : new Uint8Array(asset.body), {
        status,
        headers,
      });
    }

    return new Response(request.method === 'HEAD' ? null : Bun.file(file), { status, headers });
  },
});

console.log(`Portfolio preview running at ${server.url}`);
