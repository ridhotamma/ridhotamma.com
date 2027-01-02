# ridhotamma.com

Portfolio of **Ridho Tamma**, a senior software engineer in Karawang, Indonesia. He builds AI workflow automation, rescues and cleans up vibecoded apps, builds scalable systems, maintains live products, engineers full-stack software, and develops Roblox games. Open to freelance and remote work.

The site is a typed, prerendered TanStack Start application with a flat, minimal editorial design: real project screenshots, twenty-five transparent custom SVG illustrations in one ink-line style, calm page and section transitions, concise copy, and no shadows anywhere.

## Stack

- **TanStack Start + TanStack Router**: file-based routing, typed search params (`/contact?topic=`), loaders, per-route head management, static prerendering, instant route scroll restoration.
- **Material UI 9**: pill buttons, toggle filters, text fields, drawer, snackbar, tooltips; styles extracted on the server with `@emotion/server`; elevation/shadows disabled in the theme.
- **Framer Motion 15**: section-by-section reveals, word-by-word headings, spring count-up stats, mobile sidebar motion, and a subtle press (scale 0.92) on social icon links, wrapped in `MotionConfig reducedMotion="user"`.
- **TypeScript** strict mode, **Geist Variable** self-hosted (one family, latin subset), **Bun**, **Vite 8**, ESLint, Prettier, Sharp, lucide-react.

## Quick start

Requires **Bun 1.4+** and Node **22.12+**.

```bash
bun install
bun run dev      # http://127.0.0.1:5173
```

Production build, typecheck, lint, prerender, and local preview:

```bash
bun run check    # typecheck + lint + build (includes prerender + postbuild)
bun run start    # serves dist/client at http://localhost:3000
PORT=8080 bun run start
```

### Scripts

| Script                                                   | Purpose                                                                             |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `bun run dev`                                            | Dev server with SSR and HMR                                                         |
| `bun run build`                                          | Regenerates SEO files, typechecks, builds, prerenders all routes, writes `404.html` |
| `bun run start`                                          | Serves the prerendered `dist/client` folder with pretty URLs and 404 handling       |
| `bun run check`                                          | `typecheck` + `lint` + `build`                                                      |
| `bun run typecheck` / `lint` / `format` / `format:check` | Code quality                                                                        |
| `bun run seo`                                            | Regenerates `public/sitemap.xml`, `robots.txt`, `llms.txt`, and `llms-full.txt`     |
| `bun run images`                                         | Regenerates responsive AVIF/WebP/JPEG screenshots                                   |
| `bun run og`                                             | Regenerates 1200×630 Open Graph cards via headless Chrome                           |
| `bun run brand`                                          | Regenerates the R monogram, favicons, app icons, manifest                           |
| `bun run assets`                                         | images + brand + OG + SEO                                                           |

## Routes

| Route                                                        | What it is                                                                                                                                                                                                                                                |
| ------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                          | Shared split hero with transparent system illustration, clean two-column selected work grid (4 featured projects), rescue statement band, six illustrated service rows linking to detail pages, cream about/facts band, lime contact band, minimal footer |
| `/services`                                                  | Services index: shared hero, six illustrative service rows, cream proof band with four real figures, lime CTA band                                                                                                                                        |
| `/services/$slug`                                            | Dedicated service detail page: service hero with 560×560 illustration, tinted problem band with 420×300 illustration, offer rows, three-step process, two real project proof cards (or facts band for Roblox), FAQ rows, lime CTA band                    |
| `/projects`                                                  | Filterable index of all 28 projects with logo-badged thumbnails, one-line summaries, and arrow cues                                                                                                                                                       |
| `/projects/$slug`                                            | Case note: screenshot(s), plain facts list, about, highlights, previous/next project rows                                                                                                                                                                 |
| `/about`                                                     | Header with résumé/contact, cream story band with four real figures, principle rows, toolkit rows, lime CTA band                                                                                                                                          |
| `/contact`                                                   | Direct email, copy-email, socials, checklist, and brief form opening a prefilled mailto draft; `?topic=` prefills one of seven service chips                                                                                                              |
| `/404`                                                       | Prerendered and copied to `404.html` as script-free static fallback                                                                                                                                                                                       |
| `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/llms-full.txt` | Generated by `scripts/generate-seo.ts`                                                                                                                                                                                                                    |

## Project structure

```text
.
├── DESIGN.md                  # Design system, Hallmark record, illustrations, page rhythm
├── netlify.toml               # Netlify build config (publish dist/client)
├── server.ts                  # Bun static server for local production preview
├── public/
│   ├── fonts/                 # Geist Variable woff2 + license
│   ├── illustrations/         # Twenty-five transparent bespoke SVG illustrations
│   ├── logos/                 # Client and product brand marks for project rows
│   ├── images/projects/       # Responsive project screenshots (AVIF/WebP/JPEG)
│   ├── og/                    # Open Graph cards
│   └── …                      # Icons, headers, generated SEO files
├── media/source/              # Original screenshots + logo source (not deployed)
├── scripts/
│   ├── generate-brand.ts      # Monogram, favicons, app icons, webmanifest
│   ├── optimize-images.ts     # 240/480/720/960/1440 AVIF + WebP + JPEG variants
│   ├── generate-og.ts         # 1200×630 social cards
│   ├── generate-seo.ts        # sitemap.xml, robots.txt, llms.txt, llms-full.txt
│   └── postbuild.ts           # Script-free 404.html, removes /404, defers hydration after first paint
└── src/
    ├── router.tsx             # Router factory (preload intent, instant scroll restoration)
    ├── server.ts              # Custom Start entry: inlines Emotion critical CSS
    ├── routes/                # File-based routes, head() metadata, routes.css entry
    ├── features/              # home, services, projects, about, contact, not-found pages + CSS
    ├── components/
    │   ├── layout/            # SiteHeader (Framer Motion sidebar menu), SiteFooter
    │   ├── motion/            # MotionProvider, Reveal primitives (group/text/item/on-view), CountUp, Stat
    │   └── ui/                # PillButton/PillLink, ProjectCard, ProjectImage, Illustration, SocialLinks…
    ├── content/               # services.ts (catalog + detail copy), profile.ts, projects.ts, illustrations.ts
    ├── lib/seo.ts             # Head builder + schema.org JSON-LD builders
    ├── theme/                 # MUI theme + Emotion cache + token mirror
    └── styles/                # fonts.css, tokens.css, global.css (Hallmark stamp), motion.css (reveal utilities)
```

## Editing content

- **Services catalog and detail copy**: `src/content/services.ts` (slug, title, line, hero hook, problem band, offer rows, process steps, proof projects, FAQ, CTA, section order, contact topic)
- **Profile, bio, stats, principles, rescue copy, project types, toolkit**: `src/content/profile.ts`
- **Projects**: `src/content/projects.ts` (slug, category, client, summary, overview, highlights, stack, live URL, repo URL, featured flag, image dimensions, optional gallery)
- **Project logo avatars**: square badge over every project screenshot via `src/components/ui/ProjectLogo.tsx` and `src/content/projectLogos.ts` (brand marks in `public/logos/`, Material web icon fallback for the rest)
- **Illustration sizes and alt text**: `src/content/illustrations.ts`; SVG files live in `public/illustrations/` (560×560 page/service heroes, 420×300 service feature art, 160×160 service row spot icons)

Each project references `/images/projects/<slug>-{240,480,720,960,1440}.{avif,webp,jpg}` and `/og/<slug>.jpg`. When adding a project:

1. Drop the 2880px screenshot in `media/source/images/<slug>.png`.
2. Add the entry in `src/content/projects.ts`.
3. Run `bun run assets`.
4. Run `bun run check`.

Home and services index rows link to `/services/$slug`. Each service CTA links to `/contact?topic=<label>` using labels from `projectTypes`, so the matching form chip is preselected after hydration; older shared labels are aliased to the new chips in `ContactPage.tsx`.

## SEO

Every route has its own `head()` with title, description, canonical, Open Graph, and Twitter metadata, plus `<link rel="alternate" type="text/plain">` discovery links for `/llms.txt` and `/llms-full.txt`. Prerendering writes complete HTML for all 28 project case notes, the services index, six service detail pages, the four core pages, and the 404 fallback.

Structured data is rendered on every route:

- **Sitewide entity graph:** `Person` (with contact email, `ContactPoint`, address, `sameAs` profiles, and `knowsAbout`), `Organization` (with founder, address, contact email, and external profiles), `WebSite`, and `ProfessionalService` with an `OfferCatalog` listing all six services and contact details.
- **Page schemas:** `WebPage` on home and service detail pages, `Service` with keywords, provider, area served, and `availableChannel` per service, `FAQPage` with the visible service FAQs, `CollectionPage` + `ItemList` for projects and services, `ProfilePage`, `ContactPage`, `CreativeWork` per project, and `BreadcrumbList`.
- **Speakable markup:** `SpeakableSpecification` selectors for hero copy and service FAQ answers.
- **Crawl and LLM files:** `sitemap.xml`, `robots.txt` (explicit `Allow: /` blocks for search engines and AI crawlers such as GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, and Google-Extended), `llms.txt` (entity/contact facts, service search topics, FAQs, and project index), and `llms-full.txt` (complete service copy, FAQs, all project case notes, and contact details). The static `404.html` is `noindex` and script-free.

## Performance and accessibility

- Responsive AVIF/WebP/JPEG screenshots in 240/480/720/960/1440 widths with `srcset`/`sizes`, width/height attributes, lazy loading below the fold, and eager + `fetchpriority="high"` only for LCP visuals; transparent SVG illustrations are tiny and lazy except hero. The wordmark and project logos use responsive PNG variants instead of loading full-size originals.
- `bun run start` serves the prerendered build with Brotli/gzip compression and cache headers that mirror `public/_headers`; production Netlify deploys get the same caching and compression at the CDN.
- `scripts/postbuild.ts` strips `modulepreload` hints and delays module hydration by 150ms on every prerendered page, so CSS, fonts, and the hero LCP element paint before JavaScript parsing begins. Static HTML remains fully readable and navigable during that window.
- One self-hosted latin font (Geist Variable) preloaded with `font-display: swap`.
- Emotion critical CSS inlined in the prerendered `<head>` via a custom server entry.
- Framer Motion is tree-shaken and limited to the mobile sidebar and section motion; project cards and rows use flat CSS colour transitions. Section reveals are progressive: prerendered HTML stays visible without JavaScript, below-fold groups and list items arm after hydration, headings reveal word by word, and stats count up with a spring when their row enters view. Every reveal runs once and stays visible on revisit; list items observe themselves with a small shared stagger when several enter together. Hero sections render immediately with no entrance transition on every page, including project detail headers and their hero/gallery screenshots; reduced-motion users see static content and final stat values.
- ToggleButton/form code is code-split to `/contact`; GA4 is deferred until first interaction or 3 s after load.
- Accessibility: skip link targeting a focusable `<main>`, semantic landmarks, visible instant focus rings, keyboard-operable MUI controls, an inert-backed mobile menu dialog with focus trap and return, labelled fields with required markers and invalid-field focus, reduced-motion support, OS text-scale opt-in (`meta name="text-scale"`), and zero axe-core violations across all 40 audited routes at desktop and mobile, including 150–200% text scaling.

## Deployment

Manual deploys only; there is no CI/CD workflow.

1. Build the static site:
   ```bash
   bun run check
   ```
2. Upload the `dist/client` folder to Netlify:
   - **Dashboard:** open Netlify Drop or the **Deploys** page of your site and drag the `dist/client` folder into the drop zone. Upload the folder itself, not the repository root.
   - **CLI (optional):** `npx netlify-cli deploy --prod --dir=dist/client --no-build` after `npx netlify-cli login`. The CLI links the site on first deploy and uses `netlify.toml` for the catch-all 404.
3. To publish updates, rebuild with `bun run check` and upload `dist/client` again.

- Netlify does not run a build command for manual deploys. `dist/client` is fully prerendered and already includes every HTML route, hashed asset, `404.html`, `_headers`, and SEO files.
- `netlify.toml` defines the same settings for Netlify CLI: Bun 1.4.4 with `--frozen-lockfile`, `bun run build`, publish `dist/client`, pretty URLs, and a catch-all 404 to `404.html`.
- Security and cache headers live in `public/_headers` and are copied into the publish folder. Specific cache rules are listed before `/*` because Netlify evaluates the first matching rule; each rule repeats the baseline security headers.
- Analytics: GA4 (`G-02F9JVWKH9`) is loaded by `src/lib/analytics.ts` after first interaction or 3 s after `load`; `PageViewTracker` queues a `page_view` on every client-side route change (`send_page_view: false` avoids double counting).

## Design

See [`DESIGN.md`](./DESIGN.md) for tokens, typography, the transparent illustration set, motion rules, page rhythm, responsive behavior, and the Hallmark redesign record.
