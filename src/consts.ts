// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.
//
// Social profile URLs. Override with SOCIAL_HACKMD_URL and SOCIAL_GITHUB_URL.
// Footer author name. Override with AUTHOR_NAME.
// Site name. Override with SITE_TITLE.
// Footer copyright year is computed in SITE_TIME_ZONE.

export const SITE_DESCRIPTION =
	'喜歡折騰與改造，記錄資訊技術、社會文化與娛樂休閒裡出於好奇心的實驗、觀察與思考。';

const DEFAULT_SITE_TITLE = 'BobYZH is developing every day';
const DEFAULT_SOCIAL_HACKMD_URL = 'https://hackmd.io/community/@BOBYZH';
const DEFAULT_SOCIAL_GITHUB_URL = 'https://github.com/BOBYZH';
const DEFAULT_AUTHOR_NAME = 'Bob Yu-Zhen Huang';

function configuredValue(envValue: string | undefined, fallback: string): string {
	const value = envValue?.trim();
	return value ? value : fallback;
}

export const SOCIAL_HACKMD_URL = configuredValue(
	import.meta.env.SOCIAL_HACKMD_URL,
	DEFAULT_SOCIAL_HACKMD_URL,
);
export const SOCIAL_GITHUB_URL = configuredValue(
	import.meta.env.SOCIAL_GITHUB_URL,
	DEFAULT_SOCIAL_GITHUB_URL,
);
export const AUTHOR_NAME = configuredValue(
	import.meta.env.AUTHOR_NAME,
	DEFAULT_AUTHOR_NAME,
);
export const SITE_TITLE = configuredValue(
	import.meta.env.SITE_TITLE,
	DEFAULT_SITE_TITLE,
);

export const SITE_TIME_ZONE = 'Asia/Taipei';
// BCP 47 language tag for Traditional Chinese as used in Taiwan.
export const SITE_LANG = 'zh-Hant-TW';

export function getCopyrightYear(date: Date = new Date()): string {
	return new Intl.DateTimeFormat('en', {
		year: 'numeric',
		timeZone: SITE_TIME_ZONE,
	}).format(date);
}
