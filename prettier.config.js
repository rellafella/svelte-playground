import { sortOrder as packageJsonSortOrder } from 'sort-package-json';

/**
 * Merge custom keys into the `sort-package-json` `order` array. Where
 * duplicated, delete existing and prioritize new keys.
 */
function customizeSortOrder(keys, newKeys) {
	// If new keys are in keys, remove them
	const filteredKeys = keys.filter((key) => !newKeys.includes(key));
	// Append new keys to the end
	return [...filteredKeys, ...newKeys];
}

/** @type {import('prettier').Config} */
export default {
	useTabs: true,
	trailingComma: 'all',
	tabWidth: 2,
	singleQuote: true,
	semi: true,
	printWidth: 80,
	arrowParens: 'always',
	bracketSpacing: true,
	plugins: [
		'prettier-plugin-packagejson',
		'prettier-plugin-svelte',
		'prettier-plugin-tailwindcss',
	],
	overrides: [
		{
			files: 'package.json',
			options: {
				packageSortOrder: customizeSortOrder(packageJsonSortOrder, []),
			},
		},
	],
};
