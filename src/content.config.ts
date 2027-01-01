import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { BLOG_CATEGORY_SLUGS } from './categories';

const blog = defineCollection({
	// Load Markdown and MDX files in the `src/content/blog/` directory.
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	// Type-check frontmatter using a schema
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			// Transform string to Date object
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			heroImage: z.optional(z.union([z.string().url(), image()])),
			ogImage: z.optional(z.string().url()),
			// Optional. Uncategorized posts still appear on /blog.
			category: z.enum(BLOG_CATEGORY_SLUGS).optional(),
		}),
});

const home = defineCollection({
	// Keep the homepage file outside `src/content/blog` so it is not listed as a post.
	loader: glob({ base: './src/content', pattern: 'home.mdx' }),
	schema: z.object({
		description: z.string(),
		ctaLabel: z.string(),
		ctaHref: z.string(),
	}),
});

export const collections = { blog, home };
