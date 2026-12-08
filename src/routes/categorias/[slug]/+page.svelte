<script lang="ts">
	import Seo from '$lib/components/seo.svelte';
	import ProductGrid from '$lib/components/product-grid.svelte';
	import { categorias } from '$lib/data/categorias';
	import { SITE_URL, SITE_NAME } from '$lib/seo';

	let { data } = $props();
	const cat = $derived(data.categoria);
	const outras = $derived(categorias.filter((c) => c.slug !== cat.slug));

	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: cat.nome,
			description: cat.seoDescription,
			url: `${SITE_URL}/categorias/${cat.slug}`,
			mainEntity: {
				'@type': 'ItemList',
				itemListElement: data.itens.map((p, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					url: `${SITE_URL}/produtos/${p.slug}`,
					name: p.nomeCompleto
				}))
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
				{ '@type': 'ListItem', position: 2, name: 'Produtos', item: `${SITE_URL}/produtos` },
				{
					'@type': 'ListItem',
					position: 3,
					name: cat.nome,
					item: `${SITE_URL}/categorias/${cat.slug}`
				}
			]
		}
	]);
</script>

<Seo title={cat.seoTitle} description={cat.seoDescription} path="/categorias/{cat.slug}" {jsonLd} />

<div class="container mx-auto px-4 py-24 max-w-6xl">
	<nav aria-label="Você está em" class="mb-8 text-sm text-muted-foreground flex flex-wrap gap-1">
		<a href="/" class="hover:text-foreground">Início</a> /
		<a href="/produtos" class="hover:text-foreground">Produtos</a> /
		<span class="text-foreground">{cat.nome}</span>
	</nav>

	<h1 class="text-3xl md:text-5xl font-bold text-primary mb-6 entra">{cat.nome}</h1>
	<div class="text-lg text-foreground/90 leading-relaxed max-w-3xl mb-12 entra entra-d1">{@html cat.texto}</div>

	<h2 class="text-2xl font-bold mb-6">Produtos desta categoria</h2>
	<ProductGrid items={data.itens} />

	<section class="mt-16 revela-sobe">
		<h2 class="text-2xl font-bold mb-4">Outras categorias</h2>
		<ul class="flex flex-wrap gap-3">
			{#each outras as c}
				<li>
					<a href="/categorias/{c.slug}" class="inline-block rounded-full border px-4 py-2 hover:bg-muted"
						>{c.nome}</a
					>
				</li>
			{/each}
		</ul>
	</section>
</div>
