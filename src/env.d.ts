/// <reference types="astro/client" />

interface ImportMetaEnv {
	readonly SOCIAL_HACKMD_URL?: string;
	readonly SOCIAL_GITHUB_URL?: string;
	readonly AUTHOR_NAME?: string;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
