import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { literalHtml } from './src/literal-html.mjs';
import { SITE } from './src/site.ts';

const { origin, pathname } = new URL(SITE.url);

export default defineConfig({
	site: origin,
	base: pathname,
	trailingSlash: 'always',
	prerenderConflictBehavior: 'error',
	integrations: [sitemap()],
	markdown: {
		processor: unified({ rehypePlugins: [literalHtml] }),
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},
});
