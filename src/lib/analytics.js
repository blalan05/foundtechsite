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

/**
 * Loads Google's script when the page has nothing better to do.
 * It counts the first page and every later one by itself, so sending page views from here would count them twice.
 */
export function startAnalytics() {
	if (!isLiveSite()) return;
	// Our privacy policy rules out advertising use, so Google is told not to use visits for it.
	gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
	gtag('js', new Date());
	gtag('config', MEASUREMENT_ID);
	const load = () => {
		const script = document.createElement('script');
		script.async = true;
		script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
		document.head.append(script);
	};
	if ('requestIdleCallback' in window) requestIdleCallback(load, { timeout: 4000 });
	else setTimeout(load, 1500);
}

/**
 * @param {string} event
 * @param {Record<string, string>} [details] never anything a visitor typed
 */
export function track(event, details = {}) {
	if (isLiveSite()) gtag('event', event, details);
}
