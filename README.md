# Margin

Margin is a minimalist Astro theme for personal blogs and journals. It includes an editable bookshelf, a year-by-year archive, light and dark palettes, an RSS feed, and a sitemap. Four sample posts show how photos, quotes, and tables look in the theme. Pages render as static HTML without client-side JavaScript.

You can edit Margin with [CosmoPress](https://cosmopress.org/), an editor for Astro sites, or work directly with the Markdown and settings in your repository.

## Get started

On GitHub, choose **Use this template** if available, or fork the repository. Open your copy in [CosmoPress](https://cosmopress.org/) to start editing. For local development, follow the steps below.

Clone your new repository and open it in a terminal. Use Node.js 24, the version listed in [`.node-version`](.node-version).

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Before publishing, set your site's title, description, author, and public URL in [`src/site.config.ts`](src/site.config.ts). The URL is used in the RSS feed, sitemap, and canonical links.

## Make it yours

| What you can change | In CosmoPress | In the project |
| --- | --- | --- |
| Site title, description, author, and public URL | Appearance → Site identity | [`src/site.config.ts`](src/site.config.ts) |
| Language, theme, accent, homepage count, summaries, reading time and tags | Appearance | [`src/site.config.ts`](src/site.config.ts) |
| Header and footer links | Header & footer | [`src/navigation.ts`](src/navigation.ts) |
| Homepage introduction, About photo and Lately cards | Pages | [Home](src/pages/index.astro) and [About](src/pages/about.astro) |
| Bookshelf titles, authors, notes and order | Lists → Books | [Books](src/data/books.json) |
| Post text, summaries, dates, formats, tags, drafts and covers | Posts | [`src/content/posts/`](src/content/posts) |
| Colors, fonts, and spacing | — | [`src/styles/global.css`](src/styles/global.css) |

- Set `lang` to a language code such as `en-CA`.
- Choose `light`, `dark`, or `auto` for `appearance.theme`. The default, `auto`, follows the reader's device.
- Choose `sage`, `clay`, `indigo` or `ink` for `appearance.accent`.
- Turn `blog.showSummaries` off to simplify the homepage and archive. Use `blog.showReadingTime` and `blog.showTags` to control the details on individual posts. Reading time assumes 220 words per minute.
- Adjust `blog.postsPerPage` to change how many recent posts appear on the homepage. The archive lists every published post.
- Edit the CSS variables at the top of `global.css` to change the colors and fonts.

## Edit the pages

On Home, edit the two parts of the headline separately to keep the italic second line. On About, replace the notebook photo and its description, then reorder or duplicate the cards under Lately. The footer links to the `currently` section on About. Update that link if you rename the section.

Use **Lists → Books** to add a book, write a short note or change the order on the Bookshelf page. Keep one example so the editor has a model for new entries. The book list is independent of the sample posts.

## Write a post

Use **Posts** in CosmoPress or create a Markdown file such as `first-post.md` in [`src/content/posts/`](src/content/posts). The filename becomes the post URL, so `first-post.md` appears at `/posts/first-post/`.

```markdown
---
title: My first post
description: A short summary for the archive and RSS feed.
pubDate: 2026-12-10
format: Field note
tags: [Walking, Attention]
draft: true
---

Write your post here.
```

Only the title and date are required. Choose Essay, Field note or Notebook for the optional format. Tags also appear as RSS categories. Use `YYYY-MM-DD` for the date. Change `draft` to `false` when you’re ready to publish.

Drafts stay out of the site, archive, RSS feed and sitemap. A future date alone does not hide a post. Use CosmoPress scheduling for timed publication.

The post route renders a single article so you can enable comments through CosmoPress. Comments are off by default. New pages can reuse the theme layout and prose styles. See the [CosmoPress theme guide](https://docs.cosmopress.org/guides/theme-development-tips/) for details.

### Cover photos

Add `coverImage` and `coverImageAlt` to the post's frontmatter. Use `coverImageCaption` for an optional visible caption.

```yaml
coverImage: ./images/slow-walk.webp
coverImageAlt: A brass bell hangs from a plum branch over a wet cobblestone lane.
coverImageCaption: The lane behind the houses, on an overcast morning.
```

Use a path relative to the post for Astro's image optimization. Paths such as `/images/lane.webp` refer to files in `public/images/`. See [The usefulness of a slow walk](src/content/posts/the-usefulness-of-a-slow-walk.md) for a complete example.

### Markdown examples

- [A notebook is a place to begin](src/content/posts/a-notebook-is-a-place-to-begin.md) shows an inline photo with alt text and a Markdown blockquote.
- [Keeping a record of small things](src/content/posts/keeping-a-record-of-small-things.md) shows a two-column table.
- For code, use single backticks inline or triple backticks for a block. Add a language such as `js` after the opening fence for syntax highlighting. Long code blocks scroll horizontally.

Margin supports standard Markdown and GitHub-flavored features such as task lists and strikethrough. Astro also renders footnotes. Use CosmoPress’s **Markdown** view for footnotes and raw HTML to preserve the source markup.

## Deploy

```sh
npm run build
npm run preview
```

The build writes the site to `dist/`. The preview command serves that build locally.

- **Cloudflare Workers.** The included [Wrangler configuration](wrangler.jsonc) serves `dist/`. Set `name` to match the Worker you connect to your Git repository.
- **Vercel.** Choose the Astro preset and point the project root to the folder containing `package.json`.
- **Other static hosts.** Set the build command to `npm run build` and the output directory to `dist`.

## License

[MIT](LICENSE)
