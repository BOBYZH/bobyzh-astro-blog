export const BLOG_CATEGORIES = [
	{
		slug: 'tech-computing',
		labelEn: 'Tech & Computing',
		labelZh: '資訊技術',
		description:
			'資訊技術分類文章：從翻轉筆電安裝 Ubuntu 的實測，到自己架站與本地 AI。記錄工作之餘折騰軟硬體、留下可重現做法的過程。',
	},
	{
		slug: 'society-culture',
		labelEn: 'Society & Culture',
		labelZh: '社會文化',
		description:
			'社會文化分類文章：從捷運文宣與牛肉麵，到宿舍空間與便利商店田野。整理日常生活裡不以為意、細想卻值得追問的人、地方與文化。',
	},
	{
		slug: 'leisure-hobbies',
		labelEn: 'Leisure & Hobbies',
		labelZh: '娛樂休閒',
		description:
			'娛樂休閒分類文章：涵蓋遊戲、模型、動漫與同人誌。記錄玩到一半忍不住動手改造、考據設定，或從作品裡再讀出另一層意思的過程。',
	},
] as const;

export type BlogCategorySlug = (typeof BLOG_CATEGORIES)[number]['slug'];

export const BLOG_CATEGORY_SLUGS = BLOG_CATEGORIES.map((category) => category.slug) as [
	BlogCategorySlug,
	...BlogCategorySlug[],
];
