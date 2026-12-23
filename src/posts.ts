import { getCollection } from 'astro:content';

export const allPosts = async () =>
	(await getCollection('posts')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf() || b.data.runId.localeCompare(a.data.runId),
	);

export const day = (date: Date) => date.toISOString().slice(0, 10).replaceAll('-', '. ') + '.';
