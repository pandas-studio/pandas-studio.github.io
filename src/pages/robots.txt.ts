import type { APIContext } from 'astro';
import { path } from '../site';

export const GET = ({ site }: APIContext) =>
	new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL(path('sitemap-index.xml'), site)}\n`);
