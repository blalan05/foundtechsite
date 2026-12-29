import adapter from '@sveltejs/adapter-netlify';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		// Makes every <enhanced:img> in several sizes and in smaller formats. Has to come before SvelteKit.
		enhancedImages(),
		sveltekit({
			adapter: adapter({ split: false, edge: false }),
			// Small styles go inside the page, so text doesn't wait for a second download.
			inlineStyleThreshold: 12_000
		})
	]
});
