<script lang="ts">
	import Seo from '$lib/components/seo.svelte';
	import ProductGrid from '$lib/components/product-grid.svelte';
	import { categorias } from '$lib/data/categorias';
	import { products } from '$lib/data/products';
	import { SITE_URL, SITE_NAME } from '$lib/seo';

	const jsonLd = [
		{
			'@context': 'https://schema.org',
			'@type': 'ItemList',
			name: 'Produtos Boost',
			itemListElement: products.map((p, i) => ({
				'@type': 'ListItem',
				position: i + 1,
				url: `${SITE_URL}/produtos/${p.slug}`,
				name: p.nomeCompleto
			}))
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
				{ '@type': 'ListItem', position: 2, name: 'Produtos', item: `${SITE_URL}/produtos` }
			]
		}
	];
</script>

<Seo
	title="Produtos Boost: Silicone RTV, Limpa Contato e Descarbonizante"
	description="Conheça todos os produtos automotivos Boost: silicone RTV de alta temperatura, óleo lubrificante multiuso GN-80, limpa contato e descarbonizante."
	path="/produtos"
	{jsonLd}
/>

<div class="container mx-auto px-4 py-24 max-w-6xl">
	<h1 class="text-3xl md:text-5xl font-bold text-primary mb-4 entra">Produtos Boost</h1>
	<p class="text-lg text-muted-foreground max-w-3xl mb-6 entra entra-d1">
		Produtos automotivos para vedação, lubrificação e limpeza, vendidos em caixa fechada para
		distribuidoras e autopeças e encontrados nas lojas parceiras.
	</p>

	<nav aria-label="Categorias" class="flex flex-wrap gap-3 mb-10 entra entra-d2">
		{#each categorias as cat}
			<a href="/categorias/{cat.slug}" class="rounded-full border px-4 py-2 text-sm hover:bg-muted"
				>{cat.nome}</a
			>
		{/each}
	</nav>

	<h2 class="sr-only">Todos os produtos</h2>
	<ProductGrid items={products} mostrarCategoria />
</div>
