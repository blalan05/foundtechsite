declare global {
	interface Window {
		/** The queue Google Analytics reads. */
		dataLayer?: unknown[];
	}
}

export {};
