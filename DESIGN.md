# Portfolio design system

A quiet, flat editorial portfolio for **Ridho Tamma**, senior software engineer in Karawang, Indonesia. Refactored under Hallmark v2.0.0 (`modern-minimal`, redesign full) around real work screenshots, a warm neutral palette, and one family of nine transparent ink-line illustrations.

The stamp and record live at the top of `src/styles/global.css`. Tokens live in `src/styles/tokens.css` (CSS source of truth) and are mirrored for Material UI in `src/theme/tokens.ts`.

## Direction

- **One typeface, three weights.** Geist Variable (latin subset, self-hosted): 400 display and body, 500 titles and controls, 700 reserved. No monospace, no uppercase labels, no tracked caps, no eyebrows.
- **Flat by default, no shadows.** White canvas, ink text, hairlines and solid tinted bands carry all hierarchy. Every `box-shadow` is removed in CSS and in the MUI theme (Paper, Drawer, Snackbar, Tooltip, buttons). Depth is weight, scale and space only.
- **Restrained colour.** Ink `#0d0d0d` on white, with warm cream and soft bands, one lime contact band, and coral only inside illustrations. No gradients, no glass, no blobs.
- **One hero pattern on every page.** Every top-level page uses the same full-screen split hero: `min-height: calc(100svh - var(--header-height))`, full width, display headline, one line and optional actions on the left, a 476px transparent ink-line illustration on the right (`PageHero`), with identical padding and responsive stack as home.
- **Equal work grid, quiet elsewhere.** Four featured project screenshots sit in a clean two-column grid with uniform 16:10 frames, a soft dark overlay that fades away on hover, a bottom-right square logo avatar, title, and category/client line. Sections use plain rows, fact grids, and edge-to-edge bands.
- **Bespoke transparent illustrations.** Six SVG spot illustrations share one ink line weight, rounded geometric forms, and the cream, lime, coral, and soft palette. The files in `public/illustrations/` have no background rect; alpha corners are transparent. The brief asked for transparent, consistent illustrations, which overrides Hallmark gate 80 (drawn illustration) as a requested brief element; illustrations are external `<img>` assets, not inline SVG decoration.
- **Real proof only.** 28 projects with real screenshots, 5+ years experience, 28 projects shipped, 4 core domains, Karawang, and one point of contact. No current employer is named. No invented metrics, testimonials, logos, or response promises.

## Colour tokens

| Role                      | Token                                        | Value                      |
| ------------------------- | -------------------------------------------- | -------------------------- |
| Paper                     | `--color-canvas`                             | `#ffffff`                  |
| Ink                       | `--color-primary`, `--color-ink`             | `#0d0d0d`                  |
| Ink hover                 | `--color-primary-hover`                      | `#2a2a2a`                  |
| Muted text                | `--color-muted`                              | `#5f5c55` (6.4:1 on white) |
| Soft surface              | `--color-surface-soft`                       | `#f4f2ec`                  |
| Soft surface strong       | `--color-surface-soft-strong`                | `#eae7de`                  |
| Hairline                  | `--color-hairline` / `--color-hairline-soft` | `#d9d5cc` / `#e9e6df`      |
| Cream band                | `--color-block-cream`                        | `#f5eadb`                  |
| Lime band                 | `--color-block-lime`                         | `#d9f36a`                  |
| Coral (illustration only) | `--color-block-coral`                        | `#ff8f7c`                  |
| Rule on pastel            | `--color-rule-on-block`                      | `rgb(13 13 13 / 0.18)`     |
| Error                     | `--color-error`                              | `#c41e6a`                  |

Text on bands stays ink; muted ink is used only on white.

## Typography

| Role                 | Class            | Size                              | Weight | Line-height | Tracking |
| -------------------- | ---------------- | --------------------------------- | ------ | ----------- | -------- |
| Home headline        | `.display`       | `clamp(2.75rem, 5.4vw, 5rem)`     | 400    | 1.03        | −0.035em |
| Page title           | `.display-s`     | `clamp(2.25rem, 4.4vw, 3.75rem)`  | 400    | 1.06        | −0.03em  |
| Section head (h2)    | `.section-title` | `clamp(1.875rem, 3.4vw, 3.25rem)` | 400    | 1.1         | −0.025em |
| Item title (h3)      | `.item-title`    | `1.5rem`                          | 500    | 1.25        | −0.015em |
| Lead / hero sentence | `.lead`          | `1.25rem`                         | 400    | 1.5         | −0.01em  |
| Body                 | `body`           | `1rem`                            | 400    | 1.6         | −0.005em |
| Small / metadata     | `.small`         | `0.875rem`                        | 400    | 1.5         | 0        |
| Tags / stack         | `.tag`           | `0.8125rem`                       | 400    | 1.4         | 0        |

Heads take `text-wrap: balance` and `overflow-wrap: break-word`; prose takes `pretty` and max measures of 60–65ch. Labels are sentence case in the body face, untracked. No `ch` heading cap narrower than needed for short headings; headings stay 2–6 words.

## Space, shape, motion

- **Space:** 1, 2, 4, 8, 12, 16, 24, 32, 48, 64, 88, 112px tokens (`--space-*`). Container 1120px with 48px gutters (24px under 769px).
- **Sections:** `.section` pads 88px top and bottom on white (64px mobile); `.band` sections pad 88px; the home contact band pads 48px; `--space-section-lg` 112px frames page heads and the home hero top. Section gaps intentionally vary.
- **Shape:** 6px tags/thumbnails, 12px media and form controls, 24px only where a large rounded surface exists; buttons are pills. No rounded cards around illustrations or media besides screenshot frames.
- **Motion:** project cards use a flat soft-fill hover on the whole card (no lift, no image zoom); rows, nav links, pills, and icon buttons use colour background transitions; Framer Motion gives social icon links a small `whileTap` press (0.92), fades project screenshot overlays out on hover (0.35s ease-out), and drives the mobile sidebar (open LTR, close RTL, links slide up/down in a short stagger). Sections enter one at a time rather than as a whole page: each `RevealGroup` arms after hydration, staggers its children once on scroll, and stays revealed on revisit — headings split into words that rise in sequence, paragraphs/links follow one by one with a ~0.52–0.56s exponential ease-out, and stat rows observe themselves too, sliding up on a spring while their totals count up from zero. Repeated list items (project cards and rows, the five service rows, About principles and toolkit groups, project highlights, and previous/next rows) use `RevealOnView`: each observes itself, reveals when it enters the viewport with a small shared stagger when several arrive together, and never replays. Above-fold page heads use a CSS `intro-rise` with 80ms steps (title, lead, actions, illustration) so they start with first paint. No floating elements, no shadows, no scroll-jacking. Content stays visible in prerendered HTML and without JavaScript; reduced-motion users get no movement (`MotionConfig reducedMotion="user"`, the Reveal primitives, and reduced-motion CSS).
- **States:** all links, buttons, filters, rows, and form controls have hover, `:active`, `:focus-visible` (3px ink outline, instant), and MUI disabled styles. Inputs keep a constant 1px muted border and use an inset focus outline.

## Illustrations

All nine files in `public/illustrations/` are bespoke transparent SVG spot illustrations sharing one ink stroke weight (3.5), rounded joins, and the cream, lime, coral, and soft fills (`#f5eadb`, `#d9f36a`, `#ff8f7c`, `#f4f2ec`). No background rect, no text, no browser chrome or device frames, no small decorative sparkles or loose dots, and no scribble lines. The hero illustration keeps its four dotted connector paths and its large lime sparkle badge; the service icons use solid shapes only. The AI workflow tile keeps one large sparkle inside its lime circle; the rescue illustration is a UI panel with a check badge overlapped on its bottom right; the About hero shows four puzzle pieces with the coral bottom-right piece offset and ready to connect; the AI integration tile shows a single lime puzzle piece with an AI brain inside; the UI/UX cursor hovers at the bottom edge of the left card without covering its content.

| File                   | Size    | Placement                                               |
| ---------------------- | ------- | ------------------------------------------------------- |
| `hero-system.svg`      | 560×560 | Home hero right column (priority, transparent on white) |
| `ai-automation.svg`    | 160×160 | Home service row: AI workflow automation                |
| `app-rescue.svg`       | 160×160 | Home service row: Vibecoded app rescue                  |
| `scalable-systems.svg` | 160×160 | Home service row: Systems that scale                    |
| `ai-integration.svg`   | 160×160 | Home service row: AI that fits your product             |
| `ui-ux.svg`            | 160×160 | Home service row: UI/UX that feels obvious              |

The nine replace the earlier mixed-style Pixabay raster set; no third-party illustration credit line remains. `src/content/illustrations.ts` holds intrinsic sizes and alt text; `src/components/ui/Illustration.tsx` renders the `<img>` with `alt=""` for decorative service-row art.

## Page rhythm

**Home (`/`):** full-screen settled split hero ("Messy systems?" / "Good. I like those." on two lines, one 12-word sentence, two actions, transparent system illustration) → **Shipped, not mocked.** clean two-column grid of four real screenshots (equal 16:10 frames, padded text block with title and category/client plus an inline arrow cue on the right, shared soft-strong background hover on the card, no lift or image zoom) → soft band **Built fast? Now make it last.** with one line and a text link to rescue contact → **Five things I build and fix.** five linked service rows with transparent spot art, title, one line, and a small arrow cue → cream band **Five years of calm software.** with two short paragraphs, "More about me" link, and a 2×2 facts grid (5+, 28, 4, 1 point of contact) → lime band **Tell me what's slowing you down.** with two actions → footer. About 290 visible words.

**Work (`/projects`):** shared hero ("Work that earns its keep." + one line beside `hero-work`) → filter pills and live count → hairline-separated list of all 28 projects (176px thumbnail with a soft dark overlay that fades away on hover and bottom-right square brand logo avatar, title, one-line summary, arrow cue on the right; the avatar scales down at mobile widths). Rows share the same soft-strong hover and hairline press fill; no image animation. Empty categories are not possible.

**Case note (`/projects/$slug`):** breadcrumb → title, summary, live-site/All projects pills → framed screenshot(s) with a soft dark overlay that fades away on hover via Framer Motion and a bottom-right square logo avatar (optional second gallery image for Narasi Dashboard) → plain facts list (client, category, status, stack tags) beside "About the project" and hairline "What's inside" list → soft band "More projects" with previous/next rows.

**About (`/about`):** shared hero ("Engineer by trade, problem-solver by habit.", lead, résumé + contact pills beside `hero-about`) → cream story band with two short paragraphs left and a 2×2 facts grid right (5+, 28, 4, 1) → four principle rows with hairline separators → toolkit heading/note beside four definition rows → lime CTA band **Bring me the messy part.**

**Contact (`/contact`):** shared hero ("Tell me what's slowing you down.", one line beside `hero-contact`) → two-column contact layout: left aside with "Start with a few lines.", draft note, hairline-separated email block (address, copy pill, social icons) and one helpful line; right form with name, email, four optional service chips (AI automation, app cleanup & rescue, new product build, something else; no UI/UX chip) in one row, message, submit. Validation uses the black pill snackbar; copy feedback stays inline on the copy button ("Copied!" on an ink-filled pill, fading back to "Copy email"). No inner cards, no shadows.

**404 / error:** display title, one line, two pills; `404.html` stays script-free. Every page ends with the same minimal footer: a hairline over one row with a short location line on the left and the copyright on the right, no logo, no links, no tech stack.

## Responsive

- **Under 980px:** hero stacks to one column while still filling the viewport under the nav; hero visual caps at 400px (240px under 560px); statement, about, contact inner and page-head splits settle to one column; about facts become 2×2; toolkit single column.
- **Under 900px:** primary nav collapses to a left sidebar that slides in LTR and out RTL, with staggered slide-up/down links and only the project CTA at the bottom; contact layout stacks with details in two columns until 640px.
- **Under 780px:** the work grid drops to one column; rows keep 112px thumbnails and meta moves under the summary.
- **Under 900/760/640px:** section paddings tighten to 64px; principles rows stack; toolkit rows stack; paired pills go full width under 560px; service art shrinks to 64px.

## Hallmark record

- **Run:** `redesign full` on the existing portfolio; 5 routes recorded before (`/`, `/projects`, `/about`, `/contact`, `/projects/one-portal-cms`).
- **Before:** 80 FAIL, 20 REFLEX, 10 WARN. Main tells: tracked-caps eyebrows, mono labels, four-color pastel card system with shadows, mixed-style Pixabay rasters, mid-dot metadata, image zoom hovers, crowded copy.
- **After:** `sloplint src --genre modern-minimal --render --kept` → **0 FAIL, 0 REFLEX, 0 WARN** (3 dismissed 77 section-count notes on header + list/form pages, 4 note-level 58 word budgets on dense index/form windows). `--kept` → links 49/49, fields 5/7 (2 dropped on record), handlers 14/15 (1 dropped on record), headings 46/52 (6 reworded on record), figures 1/3 (2 reworded on record); compare at `.hallmark/compare.html`. Gate 80 is waived on record with the illustration brief as the guard.
- **Word cut:** the five reviewed pages dropped from 2,147 to roughly 1,300 visible words (about 40%) to meet the concise brief and the 450-word home budget.
- **Finish review:** subagent, first word `fix`; resolved: About header/story blank half, 1920 headline wrap, repeated card lift, ToggleButton edge contrast, One Portal dev-tools badge patched out of its source screenshot, heads reworded for specificity. Waived: 80 (illustrations requested). Noted: service rows trade old deliverable chips for one concise line and an arrow cue.
- **Removed:** Pixabay raster illustrations and credits, Geist Mono font/preload, ColorBlock component, animated hero chips, before/after compare card, hover image zooms/rotations/lifts, all box-shadows, mint/lilac tokens, and the footer links, duplicate wordmark, and tech stack line (the footer is now one short location line and copyright).
- **Kept:** every route, case-note gallery and live link, project filtering, contact `?topic=` prefill, copy-email feedback, validation mailto flow, mobile sidebar, reduced-motion behavior, JSON-LD, and prerender/404 pipeline.
