import { ORIGIN, UNLISTED } from '#lib/site.js';

export const prerender = true;

/** Every page in the project, so a new one can't be forgotten. */
const PATHS = Object.keys(import.meta.glob('../**/+page.svelte'))
	.map((file) => file.slice('..'.length, -'/+page.svelte'.length) || '/')
	.filter((path) => !UNLISTED.includes(path))
	.sort();

export function GET() {
	const urls = PATHS.map((path) => `\t<url><loc>${ORIGIN}${path}</loc></url>`).join('\n');
	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
	return new Response(xml, { headers: { 'content-type': 'application/xml' } });
}
