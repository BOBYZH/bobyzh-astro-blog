import type { APIRoute } from 'astro';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { pngResponse, renderOgImage } from '../lib/og-image';

export const GET: APIRoute = async () => {
	const png = await renderOgImage({
		eyebrow: '個人部落格',
		title: SITE_TITLE,
		footer: SITE_DESCRIPTION,
	});
	return pngResponse(png);
};
