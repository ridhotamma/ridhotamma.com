/**
 * Renders 1200×630 Open Graph share cards for the home page and every project
 * using headless Chrome, then compresses them to JPEG.
 *
 * Run with: bun run og
 */
import { mkdir, mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import sharp from 'sharp';
import { getCategoryLabel, projects, type Project } from '../src/content/projects';
import { profile } from '../src/content/profile';

const root = resolve(import.meta.dir, '..');
const fontsDir = resolve(root, 'public/fonts');
const sourceDir = resolve(root, 'media/source/images');
const brandDir = resolve(root, 'public/brand');
const outputDir = resolve(root, 'public/og');
const chromePath =
  process.env.CHROME_PATH ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

await rm(outputDir, { recursive: true, force: true });
await mkdir(outputDir, { recursive: true });

const blockColors: Record<string, string> = {
  lime: '#d9f36a',
  cream: '#f5eadb',
  coral: '#ff8f7c',
};

const categoryBackground: Record<string, string> = {
  products: blockColors.lime!,
  commerce: blockColors.cream!,
  web: blockColors.cream!,
  interactive: blockColors.coral!,
};

const baseCss = `
@font-face { font-family: 'Geist'; src: url('/fonts/geist.woff2') format('woff2'); font-weight: 100 900; font-style: normal; }
* { box-sizing: border-box; }
html, body { margin: 0; width: 1200px; height: 630px; overflow: hidden; }
body {
  font-family: 'Geist', 'Helvetica Neue', sans-serif;
  color: #0d0d0d;
  -webkit-font-smoothing: antialiased;
  position: relative;
}
.frame { position: absolute; inset: 0; padding: 46px 56px 44px; display: flex; flex-direction: column; justify-content: space-between; }
.top { display: flex; justify-content: space-between; align-items: center; }
.brand { display: flex; align-items: center; gap: 12px; font-weight: 560; font-size: 25px; letter-spacing: -0.025em; }
.brand img { width: 36px; height: 36px; object-fit: contain; }
.mono { font-family: 'Geist', sans-serif; letter-spacing: 0; font-size: 16px; font-weight: 500; }
.bottom { display: flex; justify-content: space-between; align-items: center; }
.pill { display: inline-flex; align-items: center; background: #0d0d0d; color: #fff; border-radius: 999px; padding: 13px 26px; font-size: 22px; font-weight: 480; letter-spacing: -0.01em; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chip { font-family: 'Geist', sans-serif; font-size: 14px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(13,13,13,0.22); background: rgba(255,255,255,0.55); }
`;

function defaultHtml(): string {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}
body { background: #f5eadb; }
.middle { display: flex; align-items: flex-end; justify-content: space-between; gap: 36px; margin-top: 8px; }
h1 { margin: 0; font-size: 82px; font-weight: 340; line-height: 0.98; letter-spacing: -0.032em; max-width: 760px; }
.tile { width: 254px; height: 302px; border-radius: 30px; background: #d9f36a; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; transform: rotate(2.4deg); flex-shrink: 0; margin-right: 8px; }
.tile img { width: 150px; height: 150px; object-fit: contain; }
.tile .mono { font-size: 14px; }
.dot-lilac, .dot-coral { position: absolute; border-radius: 999px; }
.dot-lilac { width: 34px; height: 34px; background: #c8b6ff; top: 150px; right: 316px; }
.dot-coral { width: 20px; height: 20px; background: #ff8f7c; top: 88px; right: 256px; }
</style></head><body>
  <div class="dot-lilac"></div><div class="dot-coral"></div>
  <div class="frame">
    <div class="top">
      <div class="brand"><img src="/brand/r-mark.png" alt="">Ridho Tamma</div>
      <div class="mono">Portfolio ${new Date().getFullYear()}</div>
    </div>
    <div class="middle">
      <h1>Software that ships.<br>Systems that scale.</h1>
      <div class="tile">
        <img src="/brand/r-mark.png" alt="">
        <div class="mono">Full-stack engineer</div>
      </div>
    </div>
    <div class="bottom">
      <div class="pill">ridhotamma.com</div>
      <div class="mono">Software Engineer, Karawang, Indonesia</div>
    </div>
  </div>
</body></html>`;
}

function projectHtml(project: Project): string {
  const background = categoryBackground[project.category] ?? blockColors.cream!;
  const titleSize = project.name.length > 26 ? 52 : project.name.length > 18 ? 60 : 70;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${baseCss}
body { background: ${background}; }
.middle { display: flex; align-items: center; justify-content: space-between; gap: 34px; }
.copy { width: 500px; display: flex; flex-direction: column; gap: 20px; }
.eyebrow { display: flex; gap: 10px; align-items: center; }
h1 { margin: 0; font-size: ${titleSize}px; font-weight: 350; line-height: 1.02; letter-spacing: -0.03em; text-wrap: balance; }
.shot { width: 534px; height: 388px; background: #ffffff; border-radius: 22px; padding: 12px; transform: rotate(-2deg); box-shadow: 0 22px 50px rgba(13,13,13,0.16); flex-shrink: 0; }
.shot-inner { width: 100%; height: 100%; border-radius: 12px; overflow: hidden; border: 1px solid rgba(13,13,13,0.08); background: #f4f2ec; }
.shot img { width: 100%; height: 100%; object-fit: cover; object-position: top center; display: block; }
</style></head><body>
  <div class="frame">
    <div class="top">
      <div class="brand"><img src="/brand/r-mark.png" alt="">Ridho Tamma</div>
      <div class="mono">${getCategoryLabel(project.category)}, ${project.client}</div>
    </div>
    <div class="middle">
      <div class="copy">
        <div class="mono">${project.liveUrl ? 'Live project' : 'Product work'}</div>
        <h1>${project.name}</h1>
        <div class="chips">${project.stack
          .slice(0, 4)
          .map((item) => `<span class="chip">${item}</span>`)
          .join('')}</div>
      </div>
      <div class="shot"><div class="shot-inner"><img src="/source/${project.slug}.png" alt=""></div></div>
    </div>
    <div class="bottom">
      <div class="pill">ridhotamma.com</div>
      <div class="mono">${profile.role}</div>
    </div>
  </div>
</body></html>`;
}

const server = Bun.serve({
  port: 0,
  async fetch(request) {
    const { pathname } = new URL(request.url);

    if (pathname === '/og/default')
      return new Response(defaultHtml(), {
        headers: { 'content-type': 'text/html; charset=utf-8' },
      });

    const projectMatch = /^\/og\/([a-z0-9-]+)$/.exec(pathname);
    if (projectMatch?.[1]) {
      const project = projects.find((item) => item.slug === projectMatch[1]);
      if (project)
        return new Response(projectHtml(project), {
          headers: { 'content-type': 'text/html; charset=utf-8' },
        });
    }

    const fontFiles: Record<string, string> = {
      '/fonts/geist.woff2': resolve(fontsDir, 'geist-latin-wght-normal.woff2'),
    };
    const fontPath = fontFiles[pathname];
    if (fontPath)
      return new Response(Bun.file(fontPath), { headers: { 'content-type': 'font/woff2' } });

    if (pathname === '/brand/r-mark.png')
      return new Response(Bun.file(resolve(brandDir, 'r-mark.png')));

    const sourceMatch = /^\/source\/([a-z0-9-]+)\.png$/.exec(pathname);
    if (sourceMatch?.[1]?.includes('..') === false) {
      const file = Bun.file(resolve(sourceDir, `${sourceMatch[1]}.png`));
      if (await file.exists()) return new Response(file);
    }

    return new Response('Not found', { status: 404 });
  },
});

const baseUrl = `http://127.0.0.1:${server.port}`;
const chromeProfile = await mkdtemp(join(tmpdir(), 'ridho-og-'));

async function shoot(name: string, path: string) {
  const pngPath = join(chromeProfile, `${name}.png`);
  const jpgPath = resolve(outputDir, `${name}.jpg`);

  const chrome = Bun.spawn(
    [
      chromePath,
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-extensions',
      '--disable-background-networking',
      '--force-device-scale-factor=1',
      `--user-data-dir=${join(chromeProfile, `profile-${name}`)}`,
      '--window-size=1200,630',
      '--virtual-time-budget=2500',
      `--screenshot=${pngPath}`,
      `${baseUrl}${path}`,
    ],
    { stdout: 'ignore', stderr: 'pipe' },
  );

  const exitCode = await chrome.exited;
  if (exitCode !== 0) {
    const stderr = await new Response(chrome.stderr).text();
    throw new Error(`Chrome failed for ${name} (exit ${exitCode}): ${stderr.slice(0, 500)}`);
  }

  await sharp(pngPath)
    .resize(1200, 630, { fit: 'cover' })
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(jpgPath);
  console.log(`· og/${name}.jpg`);
}

await shoot('default', '/og/default');
for (const project of projects) {
  await shoot(project.slug, `/og/${project.slug}`);
}

server.stop(true);
await rm(chromeProfile, { recursive: true, force: true });
console.log(`Generated ${projects.length + 1} Open Graph images in public/og/`);
