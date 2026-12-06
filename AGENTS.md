# AGENTS.md

## Commands

- Never run npx commands (or similar). Use the project's npm scripts from `package.json` instead.
- After making changes, verify with `npm run check`, `npm run format:check` and, if the change affects build output, `npm run build`.
- If Astro dev serves stale collection data, ask the user to stop it if needed, clear `.astro`, then restart it.

## Code style

- Use `className` (not `class`) for JSX attributes in Preact components, so the code stays consistent and React-portable.
- Avoid magic numbers; extract numeric constants into clearly named `CONST_VARS` using uppercase snake case.
- Name component prop interfaces `{Component}Props` (e.g. `ButtonProps`), not bare `Props`.
- Combine class-name values with the `classNames` utility (`src/utils/classNames`).
- Use the `Link` component (`src/components/Link`) instead of raw `<a>` elements in Preact components.
- Never hardcode site data (URLs, identity, strings) in components; source it from `src/config.ts`, Astro config, or collection data.
- Always prefer one main default export per file; use named exports only for secondary items.
- Type Preact functional components like this: `const Foo = ({ bar }: FooProps) => ...` — annotate the props parameter, don't annotate the const.
- Trust deprecation messages literally: try importing the suggested replacement from the package namespace (e.g. `import type { HTMLAttributes } from "preact"`) before assuming it doesn't exist.
- Keep SCSS nested to mirror the corresponding HTML structure.
- Use Astro's native Markdown rendering and code highlighting; don't add a separate Markdown renderer or syntax highlighter.

## Content style

- Code fences in `src/content`: 2-space indent per level. Never 4.
- Images in Markdown: `<figure>` + `<figcaption>`, with source/credit link when known.
- Blog posts never have `thumbnail.videoUrl`.
- Projects and blog posts embed images and videos as `<figure>` + `<figcaption>`.
- Videos: `controls muted playsInline`; almost never `loop`.
- YouTube embeds: `::youtube[VIDEO_ID]` directive.
- After floating images/videos, break wraps with `::clear`.
- External links should use `<a href="..." class="external-link" target="_blank" rel="noopener noreferrer">`
