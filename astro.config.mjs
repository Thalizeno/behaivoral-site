// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://behaivoral.com',
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Spectral',
			cssVariable: '--font-spectral',
			weights: [400, 500, 600],
			styles: ['normal', 'italic'],
			fallbacks: ['serif'],
		},
	],
});
