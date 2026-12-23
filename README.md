# Blog

The public site for posts approved in `content-agent`. Astro, static, deployed to GitHub Pages.

## Set up once

1. Fill in `src/site.ts`: the public address, title, description, newsletter and Threads links. The deploy stops while the address is still the placeholder.
2. Push to a public GitHub repository and choose **GitHub Actions** as the source under Settings > Pages.
3. In `content-agent/.env`, set:

   ```
   BLOG_CONTENT_DIR=/absolute/path/to/this/repo/src/content/posts
   BLOG_BASE_URL=<the address from src/site.ts>/posts
   ```

## Publish a post

`content-agent` saves approved posts in `src/content/posts/`. Commit and push the new file; the site is live a minute or two later. Do not change `slug` or `runId` afterwards: the address would break, and content-agent uses `runId` to check that the page is live.

## Commands

| | |
|---|---|
| `npm install` | install |
| `npm run dev` | local preview while editing |
| `npm run build` | build to `dist/`; fails when a post has wrong frontmatter |

HTML inside a post is shown as text, not run (`src/literal-html.mjs`).
