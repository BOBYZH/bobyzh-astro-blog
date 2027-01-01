const SITE_HOSTS = new Set(['bobyzh.pages.dev']);

/**
 * @param {unknown} href
 * @returns {boolean}
 */
function isExternalHref(href) {
	if (typeof href !== 'string' || href.length === 0) {
		return false;
	}

	const isAbsolute = /^[a-zA-Z][a-zA-Z\d+\-.]*:/.test(href) || href.startsWith('//');
	if (!isAbsolute) {
		return false;
	}

	try {
		const url = new URL(href, 'https://bobyzh.pages.dev');
		if (url.protocol !== 'http:' && url.protocol !== 'https:') {
			return false;
		}
		return !SITE_HOSTS.has(url.hostname);
	} catch {
		return false;
	}
}

export function externalLinksHastPlugin() {
	return {
		name: 'external-links',
		element: {
			filter: ['a'],
			visit(node, ctx) {
				if (!isExternalHref(node.properties?.href)) {
					return;
				}
				ctx.setProperty(node, 'target', '_blank');
				ctx.setProperty(node, 'rel', 'noopener noreferrer');
			},
		},
	};
}
