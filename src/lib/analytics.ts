/**
 * Client-side event helper. Sends a GA4 event when gtag is present;
 * otherwise logs in dev so you can see events while building.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
		__mtPage?: { content_group: string; language: string };
	}
}

export function track(event: string, params: Params = {}) {
	const payload = { ...window.__mtPage, ...params };
	if (typeof window.gtag === 'function') window.gtag('event', event, payload);
	if (import.meta.env.DEV) console.debug('[analytics]', event, payload);
}

/** Fire `tool_use` once per page view, the first time the user changes an input. */
export function trackFirstUse(toolId: string, category: string) {
	let sent = false;
	return () => {
		if (sent) return;
		sent = true;
		track('tool_use', { tool_name: toolId, tool_category: category });
	};
}
