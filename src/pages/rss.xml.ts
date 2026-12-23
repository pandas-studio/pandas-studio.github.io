import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { allPosts } from '../posts';
import { SITE, path } from '../site';

export async function GET(context: APIContext) {
	return rss({
		title: SITE.title,
		description: SITE.description,
		site: new URL(path(), context.site).href,
		items: (await allPosts()).map(({ id, data }) => ({
			title: data.title,
			description: data.description,
			pubDate: data.pubDate,
			link: path(`posts/${id}/`),
		})),
		customData: '<language>ko</language>',
	});
}
