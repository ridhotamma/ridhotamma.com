# Portfolio design system

A minimal editorial portfolio for Ridho Tamma, refactored under Hallmark (v2.0.0). It keeps the core brand from `learn-cybersecurity` — Geist, monochrome chrome, and flat lime, cream and coral blocks — and removes everything that did not earn its place: eyebrows, tracked-caps labels, mono chips, a scrolling marquee, decorative status dots, arrow suffixes and repeated CTA bands.

Tokens live in `src/styles/tokens.css` (CSS custom properties, the source of truth) and are mirrored for Material UI in `src/theme/tokens.ts`. The page stamp and Hallmark record lines are the first lines of `src/styles/global.css`.

## Overview

- **One typeface, three weights.** Geist Variable (latin subset, self-hosted) at 400 for display and body, 500 for titles, links and buttons, 700 reserved. No monospace face, no uppercase labels, no positive letter-spacing.
- **Monochrome chrome, flat colour blocks.** Sticky white header with a hairline under it; black ink and white canvas; three pastel blocks (lime, cream, coral) that return the page to white canvas between them.
- **Quiet surfaces.** White canvas everywhere; surface-soft only as the tinted "More projects" band on case notes. No shadows except the snackbar, no gradients, no glass, no image zoom on hover.
- **Pills for actions only.** Text buttons are pills: one filled black primary, one transparent outlined secondary. Icon buttons are borderless circular targets. Every link is a plain underlined text link or a row.
- **Left-aligned editorial hierarchy.** Headlines, section heads, leads and captions are all left aligned. Proof is real: actual screenshots of shipped projects, real facts from the previous site.

## Colour tokens

| Role                 | Token                                        | Value                      |
| -------------------- | -------------------------------------------- | -------------------------- |
| Paper                | `--color-canvas`                             | `#ffffff`                  |
| Ink                  | `--color-primary`, `--color-ink`             | `#0d0d0d`                  |
| Ink hover            | `--color-primary-hover`                      | `#2a2a2a`                  |
| Muted text           | `--color-muted`                              | `#5f5c55` (6.4:1 on white) |
| Soft surface         | `--color-surface-soft`                       | `#f4f2ec`                  |
| Hairline             | `--color-hairline` / `--color-hairline-soft` | `#d9d5cc` / `#e9e6df`      |
| Cream block          | `--color-block-cream`                        | `#f5eadb`                  |
| Coral block          | `--color-block-coral`                        | `#ff8f7c`                  |
| Lime block           | `--color-block-lime`                         | `#d9f36a`                  |
| Rule on pastel       | `--color-rule-on-block`                      | `rgb(13 13 13 / 0.18)`     |
| Error / promo accent | `--color-accent-magenta`                     | `#c41e6a` (form errors)    |

Field borders use `--color-muted` (6.4:1 against white); hover and focus outlines use ink. Body and label text stay at ink on pastel blocks.

## Typography

| Role                  | Class            | Size                              | Weight | Line-height | Tracking |
| --------------------- | ---------------- | --------------------------------- | ------ | ----------- | -------- |
| Home hero             | `.display`       | `clamp(2.75rem, 5.8vw, 5.25rem)`  | 400    | 1.02        | −0.035em |
| Page title            | `.display-s`     | `clamp(2.25rem, 4.4vw, 3.75rem)`  | 400    | 1.06        | −0.03em  |
| Section head (h2)     | `.section-title` | `clamp(1.875rem, 3.4vw, 3.25rem)` | 400    | 1.08        | −0.025em |
| Item title (h3)       | `.item-title`    | `1.5rem`                          | 500    | 1.25        | −0.015em |
| Lead / hero sentence  | `.lead`          | `1.25rem`                         | 400    | 1.5         | −0.01em  |
| Body                  | `body` / `p`     | `1.0625rem`                       | 400    | 1.6         | −0.005em |
| Small / meta / labels | `.small`         | `0.875rem`                        | 400    | 1.5         | 0        |
| Tags (stack)          | `.tag`           | `0.8125rem`                       | 400    | 1.4         | 0        |

Headlines and section heads use `text-wrap: balance`, paragraphs `text-wrap: pretty` and a 65ch maximum measure; leads cap at 46ch. Small labels are sentence case in the body face, muted on white and ink on pastel blocks.

## Spacing, shape, motion

- **Space scale:** 1, 2, 4, 8, 12, 16, 24, 32, 48, 64, 72, 96px. All padding, margin and gap values use `--space-*` tokens.
- **Container:** 1120px max width, 48px gutters (24px under 769px), centred; stays capped at 1920.
- **Section rhythm:** `.section` pads 72px top and bottom (48px mobile) → 144px between white sections; sections wrapping colour blocks pad 64px → 128px; page heads pad 64px top / 48px bottom.
- **Radii:** 6px tags and thumbnails, 12px inputs and project media, 24px colour blocks and case-note hero, pill 50px for buttons only.
- **Motion:** no keyframes or scroll reveals. Only `background-color`, `color`, `outline` and `text-decoration-color` transitions at 220ms `cubic-bezier(0.22, 1, 0.36, 1)`; all disabled under `prefers-reduced-motion`. Images stay still on hover; cards underline their title.
- **States:** links and buttons have hover, `:active`, `:focus-visible` (3px ink outline, instant) and MUI disabled styles; inputs keep a constant 1px border and use an inset outline for focus.

## Components

| Component     | File                                 | Notes                                                                                                                                                                      |
| ------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pill buttons  | `PillButton`, `PillLink`             | MUI `Button`, 48px min height. `primary` = black fill; `outline` = transparent with 1px ink border. No icons inside text buttons.                                          |
| Icon buttons  | `SocialLinks`                        | Borderless 44px circular MUI `IconButton` with tooltip; ink icon, soft background on hover only.                                                                           |
| Project card  | `ProjectCard`                        | Home only: 16:10 screenshot, h3 title, one-line summary, category label. Whole card clickable via stretched title link; hover underlines title; focus ring wraps the card. |
| Project row   | `ProjectsPage`                       | Archive list: 220px thumbnail, title, one-line summary, hairline separators. Wide rows keep the word budget low and let 25 projects read as an index.                      |
| Work row      | `ProjectDetailPage`                  | Previous/next rows on the case-note band, 144px thumbnail + label + title.                                                                                                 |
| Colour block  | `ColorBlock`                         | `cream`, `coral`, `lime`; 48px padding (32/24 mobile), 24px corners, flat fill.                                                                                            |
| Filter pills  | MUI `ToggleButtonGroup`              | White hairline pills, 44px min height; selected = ink fill, white label. Live count announced via `role="status"`.                                                         |
| Form controls | MUI `TextField`, `ToggleButtonGroup` | Labels sit above inputs in body face; inputs are 50px bordered boxes with muted border, ink focus outline; helper text sits below in muted ink. Required labels carry `*`. |
| Snackbar      | MUI `Snackbar`                       | Black pill toast for copy feedback, validation summary and email-draft opening.                                                                                            |
| Mobile menu   | MUI `Drawer`                         | Full-canvas top drawer, display-scale text links (Work, About, Contact), primary CTA, email and text links.                                                                |

## Page rhythm

**Home (`/`):** white hero (display headline, one sentence, two pills) → selected work (2×2 grid of four real screenshots) → **cream** block with "Platforms, stores, and stories." and four hairline rows → **coral** block with the "Senior craft, amplified by AI." statement, one lead and a text link → **lime** block with "From idea to live product.", one lead and two actions → minimal footer mast. Six sections total; 927 visible words across the five reviewed pages versus 2,561 before.

**Work (`/projects`):** page head "Work" + one lead + filter pills and count → hairline-separated index of all 25 projects (220px screenshots, title, one-line summary).

**Case note (`/projects/$slug`):** breadcrumb (Work / category) → display title, one-line summary, live-site primary + outlined "All projects" → 24px-framed screenshot → sticky-free facts column (client, category, status, stack tags) beside "About the project" (h2) and "What's inside" (h3 + hairline list) → tinted surface-soft band "More projects" with previous/next rows. No repeated CTA band.

**About (`/about`):** page head (display headline, one lead naming Karawang and Olsera, résumé + contact pills) → **cream** background block with two short paragraphs and a three-figure stats row (5+, 25, 4) across its foot → white toolkit section with "Tools behind the work" and four definition rows of plain tool names.

**Contact (`/contact`):** page head → "Start a project brief" section with note on the right → hairline-bounded details row (large email link, outlined copy-email pill, social icons) → one-line "Helpful to include" hint → full-width form (name*, email*, optional project-type pills, message*, submit). No inner card.

**404:** centered-left display head "Page not found.", one lead and two pills, served as script-free static HTML for unknown URLs.

## Responsive

- **≤1024px:** header résumé link hides.
- **≤900px:** primary nav collapses into the MUI Drawer menu; the CTA pill stays until 560px.
- **≤860px / ≤640px:** home grid and archive rows drop to one column; archive rows keep a 112px thumbnail.
- **≤768px:** section padding drops to 48px, colour blocks to 32px × 24px padding, page heads to 48px / 32px; gutter 24px.
- **≤560px:** display sizes step down; pill buttons go full width where they pair up; submit button stretches.

## Hallmark record

- **Genre:** modern-minimal · **Theme:** custom (brand tokens kept) · **Posture:** restrained · **Surface:** absolute
- **Shape:** Portfolio-first editorial · **Job:** hire · **Hero:** Banner (`/`)
- **Sweep:** `sloplint src --genre modern-minimal --render` → 0 FAIL · 0 REFLEX · 0 WARN (4 × 77 dismissed on record, 3 NOTE-level 58 word counts at 82–90 words) · `--kept`: links 40/41 (1 dropped on record), fields 5/5, handlers 14/14.
- **Finish review:** subagent (fresh context) → first word `fix`; findings resolved: merged Work/Contact duplicate heads, filled About/Contact empty halves, restored `*` on required labels, curly apostrophes in the header CTA, employer Olsera visible on About/footer, résumé link back in the desktop header.
- **Not carried over (deliberate, for concision):** dark hero note card and stat strip, "How I work" process block, home direct-lines card, case-note "Built with" block, repeated CTA bands, about principles section, contact checklist and secondary links.
