import { stat } from 'node:fs/promises';
import { join, resolve, sep } from 'node:path';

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
  if (
    file.includes(`${sep}fonts${sep}`) ||
    file.includes(`${sep}images${sep}`) ||
    file.includes(`${sep}brand${sep}`)
  ) {
    return 'public, max-age=31536000, immutable';
  }
  return 'public, max-age=3600';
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

    return new Response(request.method === 'HEAD' ? null : Bun.file(file), { status, headers });
  },
});

console.log(`Portfolio preview running at ${server.url}`);
