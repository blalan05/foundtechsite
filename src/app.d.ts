declare global {
	namespace svelteHTML {
		// eslint-disable-next-line @typescript-eslint/no-unused-vars -- has to repeat Svelte's own declaration
		interface HTMLAttributes<T> {
			/** Names the field that only robots fill in. Netlify looks for this exact spelling. */
			'netlify-honeypot'?: string;
		}
	}

	interface Window {
		/** The queue Google Analytics reads. */
		dataLayer?: unknown[];
	}
}

export {};
