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
| Name, intro, email, LinkedIn, homepage details, section blurbs | `src/data/site.ts` | everywhere |
| A job or role | `src/content/career/<name>.md` | `/career` |
| A 180DC chapter | `src/content/180dc/<name>.md` | `/180dc` |
| A trip | `src/content/travel/<name>.md` | `/travel` and `/travel/<name>` |
| A teardown, case or essay | `src/content/writing/<name>.md` | `/writing` and `/writing/<name>` |

Each folder has a `_template.md` listing every field with comments. To add something, copy the template, drop the leading underscore, fill it in and set `draft: false` (or delete that line). Files starting with `_` are never published.

- **Roles**: order with `order:` (lower comes first). `metrics:` render as stamps. Leave the body empty and the page says “Full story coming soon.”
- **Trips**: `code:` is the three-letter code printed on the stamp (JPN, IND…). Photos go in `public/images/travel/` and are referenced as `/images/travel/photo.jpg`, both for `cover:` and inside the text.
- **Writing**: the Writing section stays hidden from the nav and homepage until the first post is published.
- **Homepage “Latest”** picks up the three newest trips and posts automatically.
- **Resume**: put a PDF in `public/` and set `resume: '/resume.pdf'` in `src/data/site.ts` to add a link in the footer.

If a field is wrong (a typo in a date, say), `npm run build` stops with a message naming the file and the field.

## Structure

- `src/pages/`: routes (`index`, `career`, `180dc`, `travel/`, `writing/`, `404`)
- `src/content.config.ts`: the fields each kind of content accepts
- `src/components/`: `Stamp`, `RoleEntry`, `TripStamp`, `PageHead`, `Article`
- `src/layouts/Layout.astro`: header, footer, fonts and link previews
- `src/styles/global.css`: colours, type, and Markdown styling
