import { error } from '@sveltejs/kit';
import { getProduct, products } from '$lib/data/products';
import { getPosts } from '$lib/data/posts';

// Gera uma página estática para cada produto
export function entries() {
	return products.map((p) => ({ slug: p.slug }));
}

export async function load({ params }) {
	const product = getProduct(params.slug);

	if (!product) {
		error(404, 'Produto não encontrado');
	}

	// Artigos do blog sobre este produto (campo "produto" do post ou o post principal do produto)
	const artigos = (await getPosts())
		.filter((post) => post.produto === product.slug || post.slug === product.blogSlug)
		.map(({ slug, title }) => ({ slug, title }));

	return { product, artigos };
}
