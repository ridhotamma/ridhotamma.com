# Source assets

Original source files used to generate the optimized web assets in `public/images/projects/` and `public/og/`.

These files are **not deployed** and are excluded from Prettier. Keep them here when adding or re-optimizing content.

- `profile-logo.png`: source R monogram used by `bun run brand` to generate the favicons and app icons.
- `images/<project-slug>.png`: one screenshot per project in `src/content/projects.ts`. Run `bun run images && bun run og && bun run seo` after changes.
