# Margin

Margin is a minimalist Astro theme for personal blogs and journals. It includes a year-by-year archive, light and dark palettes, an RSS feed, and a sitemap. Four sample posts show how photos, quotes, and tables look in the theme. Pages render as static HTML without client-side JavaScript.

You can edit Margin with [CosmoPress](https://cosmopress.org/), an editor for Astro sites, or work directly with the Markdown and settings in your repository.

## Get started

On GitHub, select **Use this template** to create your own copy. Clone your new repository and open it in a terminal. Use Node.js 24, the version listed in [`.node-version`](.node-version).

```sh
npm ci
npm run dev
```

Open the local address Astro prints. Before publishing, set your site's title, description, author, and public URL in [`src/site.config.ts`](src/site.config.ts). The URL is used in the RSS feed, sitemap, and canonical links.

## Make it yours

| What you can change | In CosmoPress | In the project |
| --- | --- | --- |
| Site title, description, author, and public URL | Appearance → Site identity | [`src/site.config.ts`](src/site.config.ts) |
| Language, light or dark appearance, and the number of posts on the homepage | Appearance | [`src/site.config.ts`](src/site.config.ts) |
| Header and footer links | Menus | [`src/navigation.ts`](src/navigation.ts) |
| Homepage introduction and About copy | Pages | [Home](src/pages/index.astro) and [About](src/pages/about.astro) |
| Post text, summaries, dates, drafts, and cover images | Posts | [`src/content/posts/`](src/content/posts) |
| Colors, fonts, and spacing | — | [`src/styles/global.css`](src/styles/global.css) |

- Set `lang` to a language code such as `en-CA`.
- Choose `light`, `dark`, or `auto` for `appearance.theme`. The default, `auto`, follows the reader's device.
- Adjust `blog.postsPerPage` to change how many recent posts appear on the homepage. The archive lists every published post.
- Edit the CSS variables at the top of `global.css` to change the colors and fonts.

## Write a post

Use **Posts** in CosmoPress or create a Markdown file such as `first-post.md` in [`src/content/posts/`](src/content/posts). The filename becomes the post URL, so `first-post.md` appears at `/posts/first-post/`.

```markdown
---
title: My first post
description: A short summary for the archive and RSS feed.
pubDate: 2026-12-10
draft: true
---

Write your post here.
```

Use `YYYY-MM-DD` for the date. Change `draft` to `false` when you’re ready to publish.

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
