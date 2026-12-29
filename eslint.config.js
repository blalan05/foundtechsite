import js from '@eslint/js';
import globals from 'globals';
import svelte from 'eslint-plugin-svelte';
import ts from 'typescript-eslint';

export default ts.config(
	js.configs.recommended,
	...ts.configs.recommended,
	...svelte.configs['flat/recommended'],
	{
		languageOptions: {
			globals: {
				...globals.browser,
				...globals.node,
				gtag: 'readonly'
			}
		}
	},
	{
		ignores: ['.svelte-kit/**', '.netlify/**', 'build/**', 'node_modules/**']
	}
);
