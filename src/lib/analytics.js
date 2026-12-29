// Google Analytics: page views and a few events, none of which carry what a visitor typed.
import { ORIGIN } from './site.js';

const MEASUREMENT_ID = 'G-MV3HHZNCFM';

/** Previews and local copies would otherwise count as visitors. */
const isLiveSite = () => location.origin === ORIGIN;

/**
 * Queues a call for Google's script, which only understands the arguments object itself, not an array.
 * @type {(...args: unknown[]) => void}
 */
const gtag = function () {
	window.dataLayer ??= [];
	window.dataLayer.push(arguments);
};

/** Google's script counts page changes by itself, but only from the moment it is here. */
let googleCounts = false;

/** Loads Google's script when the page has nothing better to do. */
export function startAnalytics() {
	if (!isLiveSite()) return;
	// Our privacy policy rules out advertising use, so Google is told not to use visits for it.
	gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
	gtag('js', new Date());
	gtag('config', MEASUREMENT_ID, { send_page_view: false });
	const load = () => {
		const script = document.createElement('script');
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
		script.onload = () => (googleCounts = true);
		document.head.append(script);
	};
	if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 4000 });
	else setTimeout(load, 1500);
}

/**
 * Queues each page with its own address until Google's script takes over. Someone who clicks on quickly would
 * otherwise lose the page they landed on, and with it the campaign that brought them.
 * @param {import('$app/navigation').AfterNavigate} navigation
 */
export function countPage({ from }) {
	if (googleCounts) return;
	track('page_view', {
		page_location: location.href,
		page_title: document.title,
		page_referrer: from?.url.href ?? document.referrer
	});
}

/**
 * @param {string} event
 * @param {Record<string, string>} [details] never anything a visitor typed
 */
export function track(event, details = {}) {
	if (isLiveSite()) gtag('event', event, details);
}
