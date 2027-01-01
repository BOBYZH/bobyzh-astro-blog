import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { BLOG_CATEGORY_SLUGS } from './categories';

// Public R2 prefix for share images. Change this one constant when binding a custom domain.
const R2_OG_PREFIX = 'https://pub-18a6f589f62d46cd9d77761d7b7e167e.r2.dev/og/';

function escapeRegExp(value: string): string {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const ogImagePattern = new RegExp(`^${escapeRegExp(R2_OG_PREFIX)}.+\\.png$`);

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
			heroImage: image().optional(),
			ogImage: z
				.string()
				.regex(
					ogImagePattern,
					`ogImage 必須以 ${R2_OG_PREFIX} 開頭，並以 .png 結尾`,
				)
				.optional(),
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
