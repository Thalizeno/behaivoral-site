// @ts-check

import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// https://astro.build/config
// Fonts come from the @fontsource packages (imported in BaseHead) and are
// bundled into the build, so visitors' browsers never contact Google.
export default defineConfig({
	site: 'https://behaivoral.com',
	integrations: [mdx(), sitemap()],
});
