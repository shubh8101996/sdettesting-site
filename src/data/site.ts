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
	// TODO: Update with your display name or pen name if desired
	handle: '@sdettesting',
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
	youtube: {
		id: 'youtube',
		label: 'YouTube',
		handle: '@sdettesting',
		// TODO: Replace with your exact YouTube channel URL
		url: 'https://youtube.com/@sdettesting',
		ariaLabel: 'SDET Testing on YouTube (opens in a new tab)',
		external: true,
	},
	instagram: {
		id: 'instagram',
		label: 'Instagram',
		handle: '@sdettesting',
		// TODO: Replace with your exact Instagram profile URL
		url: 'https://instagram.com/sdettesting',
		ariaLabel: 'SDET Testing on Instagram (opens in a new tab)',
		external: true,
	},
	github: {
		id: 'github',
		label: 'GitHub',
		handle: 'github.com/sdettesting',
		// TODO: Replace with your exact GitHub profile URL
		url: 'https://github.com/sdettesting',
		ariaLabel: 'SDET Testing on GitHub (opens in a new tab)',
		external: true,
	},
	linkedin: {
		id: 'linkedin',
		label: 'LinkedIn',
		handle: 'in/sdettesting',
		// TODO: Replace with your exact LinkedIn profile URL
		url: 'https://linkedin.com/in/sdettesting',
		ariaLabel: 'SDET Testing on LinkedIn (opens in a new tab)',
		external: true,
	},
	email: {
		id: 'email',
		label: 'Email',
		handle: 'contact@sdettesting.com',
		// TODO: Replace with your preferred contact email address
		url: 'mailto:contact@sdettesting.com',
		ariaLabel: 'Send email to SDET Testing',
		external: false,
	},
};

export function getActiveSocialLinks(): SocialLink[] {
	return Object.values(SOCIAL_LINKS).filter((item) => item.url.trim().length > 0);
}
