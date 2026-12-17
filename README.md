# Ops Reckoning: comic site

Promotional site for both volumes of Ops Reckoning. Visitors flip through the opening pages, meet the cast, sign up, and then get the buttons to read or download the comic.

## Run it

```sh
bun install
cp .env.example .env   # then fill it in
bun run dev
```

`bun run build` type-checks and writes the site to `dist/`. `bun run preview` serves that build.

## Environment

| Variable | What it does |
| --- | --- |
| `PUBLIC_NOTIFY_ENDPOINT` | The Google Apps Script URL the first site already uses |
| `PUBLIC_READ_URL` | Where "Read it now" goes after sign-up |
| `PUBLIC_DOWNLOAD_URL` | Where "Download the PDF" goes after sign-up |
| `SITE_URL` | The public address, for share images and the canonical link |

A button only appears if its link is set. With neither set, the sign-up text changes to "we'll write when it's out". These values are read at build time, so rebuild after changing them.

The links are not in the HTML, but they are in the site's JavaScript. That keeps them from visitors who haven't signed up, not from someone who goes looking in the source.

## Change the words and pictures

All volumes, preview pages, characters and scrapbook snippets are in `src/data/comic.ts`. Artwork is in `src/assets/comic/`.

See `ARCHITECTURE.md` for how the code is organised.
