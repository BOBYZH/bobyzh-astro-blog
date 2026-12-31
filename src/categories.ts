export const BLOG_CATEGORIES = [
	{
		slug: 'tech-computing',
		labelEn: 'Tech & Computing',
		labelZh: '資訊技術',
	},
	{
		slug: 'society-culture',
		labelEn: 'Society & Culture',
		labelZh: '社會文化',
	},
	{
		slug: 'leisure-hobbies',
		labelEn: 'Leisure & Hobbies',
		labelZh: '娛樂休閒',
	},
] as const;

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]['slug'];

export const BLOG_CATEGORY_SLUGS = BLOG_CATEGORIES.map((category) => category.slug) as [
	BlogCategorySlug,
	...BlogCategorySlug[],
];
