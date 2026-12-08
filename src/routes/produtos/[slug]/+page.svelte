<script lang="ts">
	import Seo from '$lib/components/seo.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { ArrowLeft, CheckIcon } from '@lucide/svelte';
	import { IconBrandWhatsapp } from '@tabler/icons-svelte';
	import { ShoppingCartIcon, MapPinIcon, FileDownIcon } from '@lucide/svelte';
	import { SITE_URL, SITE_NAME, absoluteUrl } from '$lib/seo';
	import { empresa, linkWhatsapp } from '$lib/data/empresa';
	import { getCategoria } from '$lib/data/categorias';
	import { products } from '$lib/data/products';

	let { data } = $props();
	const product = $derived(data.product);
	const categoria = $derived(getCategoria(product.categoria));
	const fotos = $derived([{ src: product.image, alt: product.nomeCompleto }, ...(product.fotos ?? [])]);
	let fotoAtual = $state(0);
	const outros = $derived(products.filter((p) => p.slug !== product.slug));

	const whatsappLink = $derived(
		linkWhatsapp(`Olá! Tenho interesse em revender o produto ${product.name} da Boost.`)
	);
	const mercadoLivreLink = $derived(product.mercadoLivre || empresa.mercadoLivreLoja);
	const pageUrl = $derived(`${SITE_URL}/produtos/${product.slug}`);

	// Dados estruturados (o Google lê isto para entender que a página é de um produto)
	const jsonLd = $derived.by(() => {
		const productLd: Record<string, unknown> = {
			'@context': 'https://schema.org',
			'@type': 'Product',
			name: product.nomeCompleto,
			description: product.seoDescription,
			image: fotos.map((f) => absoluteUrl(f.src)),
			url: pageUrl,
			brand: { '@type': 'Brand', name: 'Boost' },
			category: categoria?.nome,
			additionalProperty: product.dados.map((d) => ({
				'@type': 'PropertyValue',
				name: d.label,
				value: d.value
			}))
		};
		if (product.gtin) productLd.gtin = product.gtin;
		// Só informa oferta quando existe preço real cadastrado em products.ts
		if (product.preco) {
			productLd.offers = {
				'@type': 'Offer',
				price: product.preco.toFixed(2),
				priceCurrency: 'BRL',
				availability: 'https://schema.org/InStock',
				itemCondition: 'https://schema.org/NewCondition',
				url: (empresa.mostrarMercadoLivre && product.mercadoLivre) || pageUrl
			};
		}
		const breadcrumb = {
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
				{ '@type': 'ListItem', position: 2, name: 'Produtos', item: `${SITE_URL}/produtos` },
				...(categoria
					? [
							{
								'@type': 'ListItem',
								position: 3,
								name: categoria.nome,
								item: `${SITE_URL}/categorias/${categoria.slug}`
							}
						]
					: []),
				{
					'@type': 'ListItem',
					position: categoria ? 4 : 3,
					name: product.name,
					item: pageUrl
				}
			]
		};
		return [productLd, breadcrumb];
	});
</script>

<Seo
	title={product.seoTitle}
	description={product.seoDescription}
	path="/produtos/{product.slug}"
	image={product.image}
	{jsonLd}
/>

<article class="container mx-auto px-4 py-24 max-w-5xl">
	<nav aria-label="Você está em" class="mb-8 text-sm text-muted-foreground flex flex-wrap gap-1">
		<a href="/" class="hover:text-foreground">Início</a> /
		<a href="/produtos" class="hover:text-foreground">Produtos</a> /
		{#if categoria}
			<a href="/categorias/{categoria.slug}" class="hover:text-foreground">{categoria.nome}</a> /
		{/if}
		<span class="text-foreground">{product.name}</span>
	</nav>

	<div class="grid md:grid-cols-2 gap-10 items-start">
		<div class="space-y-3 entra">
			<div class="aspect-square overflow-hidden rounded-xl border bg-card">
				<img
					src={fotos[fotoAtual].src}
					alt={fotos[fotoAtual].alt}
					class="w-full h-full object-cover"
					width="800"
					height="800"
				/>
			</div>
			{#if fotos.length > 1}
				<div class="flex gap-2">
					{#each fotos as foto, i}
						<button
							class={[
								'size-20 rounded-lg border overflow-hidden',
								i === fotoAtual && 'ring-2 ring-primary'
							]}
							onclick={() => (fotoAtual = i)}
							aria-label="Ver foto {i + 1}"
						>
							<img src={foto.src} alt={foto.alt} class="w-full h-full object-contain bg-white" loading="lazy" />
						</button>
					{/each}
				</div>
			{/if}
		</div>

		<div class="space-y-6 entra entra-d1">
			<h1 class="text-3xl md:text-4xl font-bold text-primary leading-tight">
				{product.nomeCompleto}
			</h1>
			<p class="text-xl text-muted-foreground">{product.description}</p>

			<div class="rounded-xl border bg-card p-4 space-y-3">
				<p class="font-semibold">Quer comprar para usar?</p>
				<div class={['grid gap-3', empresa.mostrarMercadoLivre && 'sm:grid-cols-2']}>
					{#if empresa.mostrarMercadoLivre}
						<Button
						href={mercadoLivreLink}
						target="_blank"
						rel="noopener noreferrer"
						class="gap-2 bg-yellow-400 text-black hover:bg-yellow-300"
					>
						<ShoppingCartIcon class="size-5" /> Comprar no Mercado Livre
					</Button>
					{/if}
					<Button href="/onde-comprar" variant="outline" class="gap-2">
						<MapPinIcon class="size-5" /> Lojas perto de você
					</Button>
				</div>
			</div>

			<div class="rounded-xl border bg-card p-4 space-y-3">
				<p class="font-semibold">Tem uma loja ou distribuidora?</p>
				<Button href={whatsappLink} target="_blank" rel="noopener noreferrer" class="w-full gap-2">
					<IconBrandWhatsapp class="size-5" /> Quero revender este produto
				</Button>
				<div class="flex flex-wrap gap-x-4 gap-y-1 text-sm">
					<a href="/seja-revendedor" class="underline text-muted-foreground hover:text-foreground"
						>Condições para revenda</a
					>
					<a
						href="/catalogo-boost.pdf"
						download
						class="underline text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
						><FileDownIcon class="size-4" /> Catálogo (PDF)</a
					>
					{#if product.fichaTecnica}
						<a
							href={product.fichaTecnica}
							target="_blank"
							rel="noopener noreferrer"
							class="underline text-muted-foreground hover:text-foreground inline-flex items-center gap-1"
							><FileDownIcon class="size-4" /> Ficha técnica / FISPQ</a
						>
					{:else}
						<a
							href={linkWhatsapp(`Olá! Pode me enviar a ficha técnica/FISPQ do ${product.name} Boost?`)}
							target="_blank"
							rel="noopener noreferrer"
							class="underline text-muted-foreground hover:text-foreground"
							>Pedir ficha técnica / FISPQ</a
						>
					{/if}
				</div>
			</div>
		</div>
	</div>

	<div
		class="mt-16 grid md:grid-cols-2 gap-10 leading-relaxed text-foreground/90 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mb-4"
	>
		<section class="md:col-span-2 revela-sobe">
			<h2>Para que serve o {product.name}</h2>
			<div>{@html product.desc}</div>
		</section>

		<section class="revela-sobe">
			<h2>Onde usar</h2>
			<ul class="space-y-2">
				{#each product.ondeUsar as item}
					<li class="flex gap-2"><CheckIcon class="size-5 text-primary shrink-0 mt-0.5" /> {item}</li>
				{/each}
			</ul>
		</section>

		<section class="revela-sobe">
			<h2>Como usar</h2>
			<ol class="list-decimal pl-6 space-y-2">
				{#each product.comoUsar as passo}
					<li>{passo}</li>
				{/each}
			</ol>
		</section>

		<section class="revela-sobe">
			<h2>Dados do produto</h2>
			<table class="w-full text-sm border rounded-lg overflow-hidden">
				<tbody>
					{#each product.dados as d}
						<tr class="border-b last:border-0">
							<th class="text-left font-medium p-3 bg-muted/40 w-1/2">{d.label}</th>
							<td class="p-3">{d.value}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</section>

		<section class="revela-sobe">
			<h2>Caixa para distribuidores</h2>
			<table class="w-full text-sm border rounded-lg overflow-hidden">
				<tbody>
					{#each product.specs as spec}
						<tr class="border-b last:border-0">
							<th class="text-left font-medium p-3 bg-muted/40 w-1/2">{spec.label}</th>
							<td class="p-3">{spec.value}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</section>

		<section class="revela-sobe">
			<h2>Cuidados</h2>
			<ul class="list-disc pl-6 space-y-2">
				{#each product.cuidados as c}
					<li>{c}</li>
				{/each}
			</ul>
		</section>

		<section class="revela-sobe">
			<h2>Perguntas frequentes</h2>
			<div class="space-y-3">
				{#each product.faq as f}
					<details class="rounded-lg border bg-card p-4">
						<summary class="font-semibold cursor-pointer">{f.pergunta}</summary>
						<p class="mt-2">{f.resposta}</p>
					</details>
				{/each}
			</div>
		</section>
	</div>

	{#if data.artigos.length}
		<section class="mt-12 revela-sobe">
			<h2 class="text-2xl font-bold mb-4">Artigos sobre o {product.name}</h2>
			<ul class="space-y-2">
				{#each data.artigos as artigo}
					<li>
						<a href="/blog/{artigo.slug}" class="underline text-muted-foreground hover:text-foreground"
							>{artigo.title}</a
						>
					</li>
				{/each}
			</ul>
		</section>
	{/if}

	<section class="mt-16">
		<h2 class="text-2xl font-bold mb-6 revela-sobe">Outros produtos Boost</h2>
		<div class="grid sm:grid-cols-3 gap-4 sequencia">
			{#each outros as p}
				<a href="/produtos/{p.slug}" class="rounded-xl border bg-card overflow-hidden card-anima">
					<img src={p.image} alt="{p.name} Boost" class="aspect-square object-cover w-full" loading="lazy" />
					<p class="p-3 font-semibold">{p.name}</p>
				</a>
			{/each}
		</div>
	</section>

	<Button
		href="/produtos"
		variant="ghost"
		class="mt-10 pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground"
	>
		<ArrowLeft size={20} />
		Ver todos os produtos
	</Button>
</article>
