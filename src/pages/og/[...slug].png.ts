import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { BLOG_CATEGORIES } from '../../categories';
import { pngResponse, renderOgImage } from '../../lib/og-image';

export const getStaticPaths = (async () => {
	const posts = await getCollection('blog');
	return posts.map((post) => ({
		params: { slug: post.id },
		props: { post },
	}));
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
	const post = props.post as CollectionEntry<'blog'>;
	const category = BLOG_CATEGORIES.find((item) => item.slug === post.data.category);
	const png = await renderOgImage({
		title: post.data.title,
		footer: category?.labelZh ?? '資訊技術 · 社會文化 · 娛樂休閒',
	});
	return pngResponse(png);
};
