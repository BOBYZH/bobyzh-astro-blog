import { readFile } from 'node:fs/promises';
import path from 'node:path';
import satori from 'satori';
import sharp from 'sharp';
import { SITE_TITLE } from '../consts';

const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const FONT_FAMILY = 'Blog OG Sans';

let fontDataPromise: Promise<Buffer> | undefined;

function loadOgFont(): Promise<Buffer> {
	fontDataPromise ??= readFile(path.join(process.cwd(), 'src/assets/fonts/og-sans.woff'));
	return fontDataPromise;
}

function titleFontSize(title: string): number {
	if (title.length > 42) return 44;
	if (title.length > 28) return 52;
	return 60;
}

export async function renderOgImage(options: {
	title: string;
	eyebrow?: string;
	footer?: string;
}): Promise<Buffer> {
	const fontData = await loadOgFont();
	const eyebrow = options.eyebrow ?? SITE_TITLE;
	const footer = options.footer ?? '資訊技術 · 社會文化 · 娛樂休閒';

	const svg = await satori(
		{
			type: 'div',
			props: {
				style: {
					width: '100%',
					height: '100%',
					display: 'flex',
					background: '#f4f6fb',
					color: '#0f1219',
					fontFamily: FONT_FAMILY,
				},
				children: [
					{
						type: 'div',
						props: {
							style: {
								width: 16,
								height: '100%',
								background: '#2337ff',
							},
						},
					},
					{
						type: 'div',
						props: {
							style: {
								display: 'flex',
								flexDirection: 'column',
								justifyContent: 'space-between',
								flexGrow: 1,
								padding: '64px 72px',
							},
							children: [
								{
									type: 'div',
									props: {
										style: {
											fontSize: 28,
											color: '#2337ff',
										},
										children: eyebrow,
									},
								},
								{
									type: 'div',
									props: {
										style: {
											fontSize: titleFontSize(options.title),
											lineHeight: 1.35,
											color: '#0f1219',
										},
										children: options.title,
									},
								},
								{
									type: 'div',
									props: {
										style: {
											fontSize: 26,
											color: '#60739f',
										},
										children: footer,
									},
								},
							],
						},
					},
				],
			},
		},
		{
			width: OG_WIDTH,
			height: OG_HEIGHT,
			fonts: [
				{
					name: FONT_FAMILY,
					data: fontData,
					weight: 400,
					style: 'normal',
				},
			],
		},
	);

	return sharp(Buffer.from(svg)).png().toBuffer();
}

export function pngResponse(png: Buffer): Response {
	return new Response(new Uint8Array(png), {
		headers: {
			'Content-Type': 'image/png',
		},
	});
}
