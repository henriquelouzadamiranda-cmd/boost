import type { Handle } from '@sveltejs/kit';
import { SITE_URL, slugify } from '$lib/seo';
import { getPosts } from '$lib/data/posts';

// Outros endereços que devem levar para o endereço principal (SITE_URL).
// Atenção: as páginas estáticas são entregues pela Cloudflare antes deste código rodar,
// então o redirecionamento de domínio inteiro deve ser feito também por uma
// "Redirect Rule" no painel da Cloudflare (veja o guia). Isto aqui é uma garantia extra.
const HOSTS_PARA_REDIRECIONAR = [
	'www.boostautobrasil.com.br',
	'boostauto.com.br',
	'www.boostauto.com.br'
];

function redirecionar(destino: string) {
	// 301 = mudou de endereço para sempre (o Google transfere a "força" da página antiga)
	return new Response(null, { status: 301, headers: { location: destino } });
}

export const handle: Handle = async ({ event, resolve }) => {
	const url = event.url;

	// 1) Domínios/endereços alternativos -> domínio principal
	if (HOSTS_PARA_REDIRECIONAR.includes(url.hostname)) {
		return redirecionar(SITE_URL + url.pathname + url.search);
	}

	// 2) Endereços antigos do blog (site antigo usava o nome do arquivo, com espaços e acentos)
	//    Ex.: /blog/Carnaval%20de%20BH%20-%20o%20que...  ->  /blog/carnaval-de-bh-o-que...
	const m = url.pathname.match(/^\/blog\/([^/]+)\/?$/);
	if (m) {
		let bruto = m[1];
		try {
			bruto = decodeURIComponent(bruto);
		} catch {
			/* endereço mal formado: segue normal */
		}
		const slug = slugify(bruto);
		if (slug && slug !== m[1]) {
			const posts = await getPosts();
			if (posts.some((p) => p.slug === slug)) {
				return redirecionar(`/blog/${slug}`);
			}
		}
	}

	return resolve(event);
};
