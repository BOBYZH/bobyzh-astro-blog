// Place any global data in this file.
// You can import this data from anywhere in your site by using the `import` keyword.
//
// Social profile URLs. Override with SOCIAL_HACKMD_URL and SOCIAL_GITHUB_URL.

export const SITE_TITLE = 'Astro Blog';
export const SITE_DESCRIPTION = 'Welcome to my website!';

const DEFAULT_SOCIAL_HACKMD_URL = 'https://hackmd.io/community/@BOBYZH';
const DEFAULT_SOCIAL_GITHUB_URL = 'https://github.com/BOBYZH';

function socialUrl(envValue: string | undefined, fallback: string): string {
	const value = envValue?.trim();
	return value ? value : fallback;
}

export const SOCIAL_HACKMD_URL = socialUrl(
	import.meta.env.SOCIAL_HACKMD_URL,
	DEFAULT_SOCIAL_HACKMD_URL,
);
export const SOCIAL_GITHUB_URL = socialUrl(
	import.meta.env.SOCIAL_GITHUB_URL,
	DEFAULT_SOCIAL_GITHUB_URL,
);
