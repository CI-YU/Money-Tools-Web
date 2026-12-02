import type { APIRoute } from 'astro';
import { SITE } from '../config/site';

// AdSense requires this at the root of the domain you add in AdSense.
// NOTE: if you add "ci-yu.top" in AdSense, the same line must also be served at
// https://ci-yu.top/ads.txt (the Hugo blog) — see README.
export const GET: APIRoute = () => {
	const pub = SITE.adsenseClient.replace(/^ca-/, '');
	const body = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : '# AdSense not configured yet\n';
	return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
