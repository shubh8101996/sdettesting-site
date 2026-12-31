import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { ALL_RESOURCES } from '../utils/content';

export interface SearchIndexItem {
	title: string;
	url: string;
	type: 'Article' | 'Note' | 'Page';
	category?: string;
	description?: string;
	tags?: string[];
	sourceType?: 'local' | 'google-drive' | 'google-doc';
}

const CORE_PAGES: SearchIndexItem[] = [
	{
		title: 'QA Automation Practice Playground',
		url: '/practice/',
		type: 'Page',
		category: 'Sandbox',
		description:
			'Interactive web tables, static & dynamic dropdowns, alerts, explicit wait loaders, modals, Shadow DOM, and iframes.',
	},
	{
		title: 'SDET QA Notes & Resource Hub',
		url: '/notes/',
		type: 'Page',
		category: 'Notes',
		description: `Search all ${ALL_RESOURCES.length} free downloadable PDFs and study notes.`,
	},
	{
		title: 'Selenium WebDriver IMP Notes',
		url: '/selenium-webdriver-imp-notes/',
		type: 'Page',
		category: 'Selenium WebDriver',
		description: 'Curated Selenium WebDriver PDFs, XPath cheat sheets, and interview Q&As.',
	},
	{
		title: 'Playwright IMP Notes',
		url: '/playwright-imp-notes/',
		type: 'Page',
		category: 'Playwright',
		description: 'Playwright CLI cheat sheets, MCP setup guides, and interview playbooks.',
	},
	{
		title: 'Java Testing IMP Notes',
		url: '/java-testing-imp-notes/',
		type: 'Page',
		category: 'Java',
		description: 'Direct local PDFs for Core Java OOP, collections, strings, and coding questions.',
	},
	{
		title: 'REST API Testing IMP Notes',
		url: '/api-testing-imp-notes/',
		type: 'Page',
		category: 'API Testing',
		description: 'REST API cheat sheets, HTTP status codes, Postman, and REST Assured notes.',
	},
	{
		title: 'Manual Testing IMP Notes',
		url: '/manual-testing-imp-notes/',
		type: 'Page',
		category: 'Manual Testing',
		description: 'SDLC, STLC, regression testing notes, and manual QA cheat sheets.',
	},
	{
		title: 'Automation Testing Blog',
		url: '/blog/',
		type: 'Page',
		category: 'Blog',
		description: 'Browse all Selenium, Java, TestNG, and automation tutorials.',
	},
	{
		title: 'About SDET Testing',
		url: '/about/',
		type: 'Page',
		category: 'About',
		description: 'About the SDET Testing platform, focus areas, and community channels.',
	},
	{
		title: 'Quick Links & Resources Hub',
		url: '/links/',
		type: 'Page',
		category: 'Links',
		description: 'Mobile-first directory of free SDET study notes, practice labs, and socials.',
	},
];

export const GET: APIRoute = async () => {
	const posts = (await getCollection('blog')).sort(
		(a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf(),
	);

	const articleItems: SearchIndexItem[] = posts.map((post) => ({
		title: post.data.title,
		description: post.data.description,
		category: post.data.category,
		tags: post.data.tags,
		url: `/${post.data.slug}/`,
		type: 'Article',
	}));

	const noteItems: SearchIndexItem[] = ALL_RESOURCES.map((res) => ({
		title: res.title,
		category: res.category,
		sourceType: res.sourceType,
		url: res.url,
		type: 'Note',
	}));

	const index = [...CORE_PAGES, ...articleItems, ...noteItems];

	return new Response(JSON.stringify(index), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
		},
	});
};
