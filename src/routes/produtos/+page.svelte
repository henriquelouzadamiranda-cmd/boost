<script lang="ts">
	import Seo from '$lib/components/seo.svelte';
	import ProductGrid from '$lib/components/product-grid.svelte';
	import { categorias } from '$lib/data/categorias';
	import { products, getProductsByCategoria } from '$lib/data/products';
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
	<h1 class="text-3xl md:text-5xl font-bold text-primary mb-4">Produtos Boost</h1>
	<p class="text-lg text-muted-foreground max-w-3xl mb-12">
		Produtos automotivos para vedação, lubrificação e limpeza, vendidos em caixa fechada para
		distribuidoras e autopeças e encontrados nas lojas parceiras e no Mercado Livre.
	</p>

	{#each categorias as cat}
		<section class="mb-16">
			<div class="flex flex-wrap items-baseline justify-between gap-2 mb-6">
				<h2 class="text-2xl md:text-3xl font-bold">{cat.nome}</h2>
				<a href="/categorias/{cat.slug}" class="underline text-muted-foreground hover:text-foreground"
					>Ver categoria</a
				>
			</div>
			<ProductGrid items={getProductsByCategoria(cat.slug)} />
		</section>
	{/each}
</div>
