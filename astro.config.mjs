import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import remarkCjkFriendly from 'remark-cjk-friendly';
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
		// Without it, `**"말"**를` shows its asterisks: CommonMark does not close bold between a
		// quotation mark and a Korean particle.
		processor: unified({ remarkPlugins: [remarkCjkFriendly], rehypePlugins: [literalHtml] }),
		shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
	},
});
