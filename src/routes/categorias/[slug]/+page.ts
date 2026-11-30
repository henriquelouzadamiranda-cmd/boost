import { error } from '@sveltejs/kit';
import { categorias, getCategoria } from '$lib/data/categorias';
import { getProductsByCategoria } from '$lib/data/products';

// Gera uma página estática para cada categoria
export function entries() {
	return categorias.map((c) => ({ slug: c.slug }));
}

export function load({ params }) {
	const categoria = getCategoria(params.slug);
	if (!categoria) error(404, 'Categoria não encontrada');
	return { categoria, itens: getProductsByCategoria(categoria.slug) };
}
