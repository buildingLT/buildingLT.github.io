# lakshyatiwari.com

Personal website, built with [Astro](https://astro.build) and deployed to GitHub Pages via GitHub Actions. Pushing to `main` deploys automatically (`.github/workflows/deploy.yml`).

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Adding content

You never need to touch page code to add content. Everything lives in Markdown files.

| What | Where | Shows up at |
| --- | --- | --- |
| Name, headline, intro, contact line, and the homepage road (`journey`) | `src/data/site.ts` | everywhere |
| A job or role | `src/content/career/<name>.md` | `/career` |
| A 180DC chapter | `src/content/180dc/<name>.md` | `/180dc` |
| A trip (postcard) | `src/content/travel/<name>.md` | `/travel` and `/travel/<name>` |
| A teardown, case or essay | `src/content/writing/<name>.md` | `/writing` and `/writing/<name>` |

Each folder has a `_template.md` listing every field with comments. To add something, copy the template, drop the leading underscore, fill it in and set `draft: false` (or delete that line). Files starting with `_` are never published.

- **Roles**: order with `order:` (lower comes first). `metrics:` render as small highlight pills. Leave the body empty and the page says “Full story coming soon.”
- **Homepage road**: edit the `journey` list in `src/data/site.ts`. Newest first; each stop has `title`, `role`, `when`, `note` and an optional `href`.
- **Trips**: `order:` sets the position (1 = most recent). `code:` is the three-letter code on the postmark. Without a `cover:` photo the postcard shows a “Greetings from” front. Multi-place trips can list `stops:`.
- **Adding photos**: create `public/images/travel/<trip>/`, add the files (keep each under ~500 KB; 1600px wide is plenty), then set `cover: /images/travel/<trip>/cover.jpg` and use `![caption](/images/travel/<trip>/1.jpg)` in the text. On github.com you can drag files into that folder with Add file → Upload files.
- **Itinerary**: `route:` lists the legs of a trip (`{ date: 20 Jun, from: Manali, to: Hampta Pass, mode: Trek }`) and shows as a ticket stub on the dispatch page.
- **Photo sheet**: `photos:` adds a grid of prints under the dispatch, e.g. `- { src: /images/travel/hampta-pass/1.jpg, alt: Camp below the pass, caption: Day two }`.
- **Mock cases**: paste your Cal.com or Calendly link into `booking.url` in `src/data/site.ts`. Until then the buttons on `/cases` open a pre-filled email. `length`, `where` and `price` there are shown on the page (leave one empty to hide it).
- **About**: the bio is in `src/pages/about.astro`; the facts list reuses `journey` from `src/data/site.ts`.
- **Link previews**: `public/og.png` is the image shown when the site is shared. Trips with a `cover:` use their photo instead.
- **Writing**: the Writing section stays hidden from the nav and homepage until the first post is published.

If a field is wrong (a typo in a date, say), `npm run build` stops with a message naming the file and the field.

## Structure

- `src/pages/`: routes (`index`, `career`, `180dc`, `travel/`, `cases`, `about`, `writing/`, `404`)
- `src/content.config.ts`: the fields each kind of content accepts
- `src/components/`: `Roadmap` (homepage road), `PostcardFront`, `RoleEntry`, `PageHead`, `Article`
- `src/layouts/Layout.astro`: header, footer, fonts and link previews
- `src/styles/global.css`: dark theme colours, type, cards, buttons and Markdown styling
