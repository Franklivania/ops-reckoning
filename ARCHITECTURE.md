# Architecture Notes

Set up with `frontend-setup` (Astro, landing page, GSAP). The machine-readable version is `frontend-architecture.config.json`. Update both when a material choice changes.

## Structure

| Path | Holds |
| --- | --- |
| `src/pages/index.astro` | The one page, in section order |
| `src/layouts/base-layout.astro` | Document head, share tags, global stylesheet |
| `src/components/sections/` | Header, hero, books, reader, cast, scrapbook, sign-up, footer |
| `src/components/ui/` | `scribble-button`, `scribble`, `ink-panel`, `sound-word` |
| `src/data/comic.ts` | All content: volumes, pages, characters, snippets |
| `src/scripts/` | One plain browser script per interactive section, started by `main.ts` |
| `src/services/` | `api/endpoints.ts` reads the environment, `sign-up.service.ts` posts the form |
| `src/lib/scribble.ts` | Seeded generators for scribbles and speed lines |
| `src/lib/motion/` | Text splitting and the reduced-motion check |

There are no hydrated islands and no UI framework. The page is static HTML and reads without JavaScript, except for the book reader, dragging and sign-up.

## Styling

- BEM kebab-case classes, styles colocated with each component.
- `src/styles/tokens.css` has primitive colors sampled from the comic, then semantic tokens. Component tokens (`--button-*`, `--page-*`, `--scribble-*`) live in the component that uses them.
- Type and spacing are fluid. Breakpoints sit where a layout changes: 860px (hero, cast, scrapbook), 760px or portrait (reader shows one page at a time), 1180px and 700px (book shelf), 640px (form).
- Fonts are local. Sources and licences are in `src/assets/fonts/README.md`.

## Buttons and sound words

`scribble-button` is a flat face on an SVG scribble. It takes a required `sfx` word, which peeks out on hover. Any element with `data-sfx` shouts its word when clicked, through one listener in `scripts/sfx.ts`. There is no audio.

## Book reader

Each volume is a `<dialog>` holding plain pages. `scripts/book-reader.ts` binds them into leaves, two pages each on wide screens and one on narrow ones, and rebinds when the layout changes. Pages that aren't showing are `inert`.

## Sign-up

The form posts `FormData` with no custom headers, because Apps Script can't answer a preflight request. It expects `{ "ok": true }` back. The read and download links are added to the page only after that. `localStorage` remembers a sign-up so returning visitors see the links straight away.

## Motion

GSAP with ScrollTrigger and Draggable. Simple state changes are CSS. Entrances use `gsap.from`, so content is visible if scripts don't run. With reduced motion on, entrances are skipped, pages change without turning and sound words appear without moving. Dragging is limited to a mouse, because on touch it would fight with scrolling; tapping picks a snippet up instead.
