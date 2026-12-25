// Facts and links used on more than one page.

export const ORIGIN = 'https://foundtechsolutions.com';
export const EMAIL = 'sales@foundtechsolutions.com';
export const FULLVUE_SITE = 'https://fullvue.io';

/** What the top menu shows, in order. */
export const MAIN_LINKS = /** @type {const} */ ([
	{ href: '/services', label: 'Services' },
	{ href: '/fullvue', label: 'FullVue' },
	{ href: '/products', label: 'Products' },
	{ href: '/about', label: 'About' }
]);

/** Pages that visitors reach on purpose but search engines shouldn't list. They get a noindex tag and stay out of the sitemap. */
export const UNLISTED = [
	'/thank-you',
	'/vtbiocca',
	'/products/show-vue/account-deletion',
	'/products/show-vue/terms-of-service'
];

export const ORGANIZATION = {
	'@type': 'Organization',
	'@id': `${ORIGIN}/#org`,
	name: 'FoundTech',
	legalName: 'Foundational Technologies, LLC',
	alternateName: 'Foundational Technologies',
	url: `${ORIGIN}/`,
	logo: `${ORIGIN}/logo.png`,
	image: `${ORIGIN}/og-image.png`,
	description:
		'Veteran-owned software company in Appleton, Wisconsin. Builds software for small manufacturers, trades and other hands-on businesses: custom tools, QuickBooks Online integrations, small devices, and FullVue, an ERP.',
	email: EMAIL,
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Appleton',
		addressRegion: 'WI',
		addressCountry: 'US'
	},
	areaServed: { '@type': 'Country', name: 'United States' },
	knowsAbout: ['Custom software development', 'ERP software', 'Inventory management', 'QuickBooks integration', 'Raspberry Pi systems']
};
