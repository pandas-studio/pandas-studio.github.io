import { glob } from 'astro/loaders';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';

// Written by content-agent (blog.py). The `slug` field becomes the entry id and the address.
const posts = defineCollection({
	loader: glob({ base: './src/content/posts', pattern: '*.md' }),
	schema: z.object({
		title: z.string().min(1),
		description: z.string().min(1),
		pubDate: z.coerce.date(),
		tags: z.array(z.string()),
		runId: z.string().min(1),
	}),
});

export const collections = { posts };
