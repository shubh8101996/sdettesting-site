// @ts-check
import { defineConfig } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';
import { accessibleMarkdownHastPlugins } from './src/utils/accessible-markdown-plugin.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://sdettesting.com',
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'viewport',
	},
	markdown: {
		processor: satteri({
			hastPlugins: accessibleMarkdownHastPlugins(),
		}),
	},
});
