// @ts-check

import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import sitemap from '@astrojs/sitemap';
import { defineConfig, fontProviders } from 'astro/config';
import { externalLinksHastPlugin } from './src/lib/external-links-hast-plugin.mjs';

// https://astro.build/config
export default defineConfig({
	site: 'https://bobyzh.pages.dev',
	trailingSlash: 'always',
	image: {
		domains: ['pub-18a6f589f62d46cd9d77761d7b7e167e.r2.dev'],
	},
	markdown: {
		processor: satteri({
			hastPlugins: [externalLinksHastPlugin()],
		}),
	},
	integrations: [mdx(), sitemap()],
	fonts: [
		{
			provider: fontProviders.local(),
			name: 'Atkinson',
			cssVariable: '--font-atkinson',
			fallbacks: ['sans-serif'],
			options: {
				variants: [
					{
						src: ['./src/assets/fonts/atkinson-regular.woff'],
						weight: 400,
						style: 'normal',
						display: 'swap',
					},
					{
						src: ['./src/assets/fonts/atkinson-bold.woff'],
						weight: 700,
						style: 'normal',
						display: 'swap',
					},
				],
			},
		},
	],
});
