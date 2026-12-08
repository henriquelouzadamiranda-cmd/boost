// Endereço principal (oficial) do site. Se trocar de domínio, altere só aqui
// e no static/robots.txt.
export const SITE_URL = 'https://boostautobrasil.com.br';
// Nome que o Google deve mostrar nos resultados (o mesmo usado em todos os lugares)
export const SITE_NAME = 'Boost';
export const DEFAULT_IMAGE = '/imgs/produtos_boost.webp';
export const WHATSAPP = '+55-31-99880-4464';

/** Monta a URL absoluta a partir de um caminho ("/blog", "/imgs/x.webp"...). */
export function absoluteUrl(path = '/'): string {
	if (/^https?:\/\//.test(path)) return path;
	return SITE_URL + encodeURI(path.startsWith('/') ? path : `/${path}`);
}

/** Transforma um texto em URL amigável: minúsculas, sem acentos, com hífens. */
export function slugify(text: string): string {
	return text
		.normalize('NFD')
		.replace(/[̀-ͯ]/g, '')
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');
}

export const organizationJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Organization',
	name: SITE_NAME,
	alternateName: ['Boost Auto Brasil', 'Boost Brasil'],
	url: SITE_URL,
	// Google prefere logo em imagem comum (PNG), quadrada, com pelo menos 112 px
	logo: `${SITE_URL}/android-chrome-512x512.png`,
	brand: { '@type': 'Brand', name: 'Boost' },
	description:
		'Importadora de produtos automotivos para distribuidoras e autopeças em todo o Brasil.',
	address: {
		'@type': 'PostalAddress',
		addressLocality: 'Belo Horizonte',
		addressRegion: 'MG',
		addressCountry: 'BR'
	},
	sameAs: ['https://www.instagram.com/boost_brasil'],
	contactPoint: {
		'@type': 'ContactPoint',
		telephone: WHATSAPP,
		contactType: 'sales',
		areaServed: 'BR',
		availableLanguage: 'Portuguese'
	}
};

export const websiteJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'WebSite',
	name: SITE_NAME,
	alternateName: ['Boost Auto Brasil', 'Boost Brasil'],
	url: `${SITE_URL}/`,
	inLanguage: 'pt-BR',
	publisher: { '@type': 'Organization', name: SITE_NAME, url: SITE_URL }
};
