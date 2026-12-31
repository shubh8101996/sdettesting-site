import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

const STATIC_ROUTES = [
	{ path: '/', priority: '1.0' },
	{ path: '/blog/', priority: '0.9' },
	{ path: '/notes/', priority: '0.9' },
	{ path: '/selenium-webdriver-imp-notes/', priority: '0.8' },
	{ path: '/playwright-imp-notes/', priority: '0.8' },
	{ path: '/java-testing-imp-notes/', priority: '0.8' },
	{ path: '/api-testing-imp-notes/', priority: '0.8' },
	{ path: '/manual-testing-imp-notes/', priority: '0.8' },
	{ path: '/cheatsheets/', priority: '0.8' },
	{ path: '/interview/', priority: '0.8' },
	{ path: '/practice/', priority: '0.8' },
	{ path: '/practice/a11y/', priority: '0.8' },
	{ path: '/api-sandbox/', priority: '0.8' },
	{ path: '/about/', priority: '0.7' },
	{ path: '/links/', priority: '0.7' },
];

export const GET: APIRoute = async ({ site }) => {
	const baseUrl = site?.toString().replace(/\/$/, '') || 'https://sdettesting.com';
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const staticUrls = STATIC_ROUTES.map(
		(route) => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <priority>${route.priority}</priority>
  </url>`,
	);

	const postUrls = posts.map((post) => {
		const lastmod = (post.data.updatedDate ?? post.data.pubDate).toISOString().slice(0, 10);
		return `  <url>
    <loc>${baseUrl}/${post.data.slug}/</loc>
    <lastmod>${lastmod}</lastmod>
    <priority>0.7</priority>
  </url>`;
	});

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...staticUrls, ...postUrls].join('\n')}
</urlset>
`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
		},
	});
};
