# My Docs

A documentation site built with [Next.js](https://nextjs.org) and [PzzaDocs](https://docs.pzza.works), the MDX documentation framework for Next.js.

## Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The home page redirects to `/docs`, and pages refresh as you edit the files in `content/docs`.

## Writing content

- Pages are `.mdx` or `.md` files in `content/docs`. The file path becomes the URL: `content/docs/guides/setup.mdx` is served at `/docs/guides/setup`.
- Each page starts with frontmatter. `title` is required, `description` is recommended.
- A `meta.json` in a folder sets its sidebar label, icon and page order.
- Callouts, steps, tabs, cards, file trees and highlighted code blocks work in every page without imports.

The starter pages in `content/docs` explain each of these in more detail. Replace them with your own documentation when you are ready.

## Project layout

| Path | Purpose |
| --- | --- |
| `docs.config.ts` | Site title, header navigation, search and theme |
| `lib/source.ts` | Content source that reads and compiles the MDX files |
| `app/layout.tsx` | Fonts, stylesheet and the root provider |
| `app/docs/` | Docs layout and the catch-all page route |
| `app/api/search/route.ts` | Search index for the search dialog |
| `app/llms.txt`, `app/llms-full.txt`, `app/llms.mdx/` | Plain-text and Markdown outputs for assistants |
| `proxy.ts` | Serves `/docs/<page>.mdx` from the Markdown route |
| `content/docs/` | Your pages and `meta.json` files |

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build the site for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Lint the project with ESLint |
| `npm run typecheck` | Generate route types and type-check the project |

## Learn more

- [PzzaDocs documentation](https://docs.pzza.works)
- [Next.js documentation](https://nextjs.org/docs)
