export const SITE = {
	name: 'SDET Testing',
	domain: 'sdettesting.com',
	url: 'https://sdettesting.com',
	tagline: 'Practical QA Automation Guides, Free SDET Notes & Live DOM Practice Labs',
	description:
		'Free Selenium WebDriver, Playwright, Core Java, and REST API testing guides, downloadable study PDFs, and an interactive QA automation sandbox.',
} as const;

export const AUTHOR = {
	name: 'SDET Testing',
	handle: '@selenium_webdriver_java',
	role: 'SDET & QA Automation Engineer',
	bio: 'Building practical resources for software development engineers in test—covering Selenium WebDriver, Playwright, Java test frameworks, REST API automation, and WCAG 2.1 AA web accessibility.',
	specialties: [
		'Selenium WebDriver (Java)',
		'Playwright Automation',
		'API & REST Assured Testing',
		'WCAG 2.1 AA Accessibility',
	],
} as const;

export interface SocialLink {
	id: 'youtube' | 'instagram' | 'github' | 'linkedin' | 'email';
	label: string;
	handle: string;
	url: string;
	ariaLabel: string;
	external: boolean;
}

export const SOCIAL_LINKS: Record<SocialLink['id'], SocialLink> = {
	instagram: {
		id: 'instagram',
		label: 'Instagram',
		handle: '@selenium_webdriver_java',
		url: 'https://www.instagram.com/selenium_webdriver_java/',
		ariaLabel: 'SDET Testing on Instagram (@selenium_webdriver_java, opens in a new tab)',
		external: true,
	},
	youtube: {
		id: 'youtube',
		label: 'YouTube',
		handle: '',
		// Set your YouTube channel URL when ready to enable
		url: '',
		ariaLabel: 'SDET Testing on YouTube (opens in a new tab)',
		external: true,
	},
	github: {
		id: 'github',
		label: 'GitHub',
		handle: '',
		// Set your GitHub profile URL when ready to enable
		url: '',
		ariaLabel: 'SDET Testing on GitHub (opens in a new tab)',
		external: true,
	},
	linkedin: {
		id: 'linkedin',
		label: 'LinkedIn',
		handle: '',
		// Set your LinkedIn profile URL when ready to enable
		url: '',
		ariaLabel: 'SDET Testing on LinkedIn (opens in a new tab)',
		external: true,
	},
	email: {
		id: 'email',
		label: 'Email',
		handle: '',
		// Set e.g. 'mailto:contact@sdettesting.com' when ready to enable
		url: '',
		ariaLabel: 'Send email to SDET Testing',
		external: false,
	},
};

export function getActiveSocialLinks(): SocialLink[] {
	return Object.values(SOCIAL_LINKS).filter((item) => item.url.trim().length > 0);
}
