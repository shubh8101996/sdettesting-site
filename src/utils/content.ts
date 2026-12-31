import resourcesData from '../data/resources.json';

export interface ResourceItem {
	title: string;
	category: 'Selenium WebDriver' | 'Playwright' | 'Java' | 'API Testing' | 'Manual Testing';
	url: string;
	sourceType: 'local' | 'google-drive' | 'google-doc';
}

export const ALL_RESOURCES = resourcesData as ResourceItem[];

export const RESOURCE_CATEGORIES = [
	{
		name: 'Selenium WebDriver' as const,
		slug: '/selenium-webdriver-imp-notes/',
		shortDesc: 'WebDriver architecture, locators, waits, TestNG, Grid, and Playwright migration sheets.',
		tone: 'selenium' as const,
	},
	{
		name: 'Playwright' as const,
		slug: '/playwright-imp-notes/',
		shortDesc: 'Playwright CLI cheat sheets, MCP setup guides, interview playbooks, and migration notes.',
		tone: 'playwright' as const,
	},
	{
		name: 'Java' as const,
		slug: '/java-testing-imp-notes/',
		shortDesc: 'Core Java OOP, collections, string coding programs, methods, and interview Q&As.',
		tone: 'java' as const,
	},
	{
		name: 'API Testing' as const,
		slug: '/api-testing-imp-notes/',
		shortDesc: 'REST API cheat sheets, HTTP status codes, Postman, PUT vs PATCH, and REST Assured.',
		tone: 'api' as const,
	},
	{
		name: 'Manual Testing' as const,
		slug: '/manual-testing-imp-notes/',
		shortDesc: 'SDLC, STLC, regression testing, bug lifecycle notes, and QA interview cheat sheets.',
		tone: 'manual' as const,
	},
] as const;

export function getCategoryCount(categoryName: ResourceItem['category']): number {
	return ALL_RESOURCES.filter((item) => item.category === categoryName).length;
}

export function getReadingTimeMinutes(body?: string): number {
	if (!body) return 1;
	const words = body
		.replace(/```[\s\S]*?```/g, ' ')
		.replace(/[#>*`|\-_]/g, ' ')
		.trim()
		.split(/\s+/)
		.filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
}

export function formatDate(date: Date): string {
	return new Intl.DateTimeFormat('en-US', {
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		timeZone: 'UTC',
	}).format(date);
}

export function toAbsoluteCanonical(pathname: string): string {
	const normalized = pathname.endsWith('/') || pathname.includes('.') ? pathname : `${pathname}/`;
	return new URL(normalized, 'https://sdettesting.com').toString();
}
