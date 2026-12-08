<script lang="ts">
	import { Button } from "$lib/components/ui/button/index.js";
	import { ArrowLeft } from "@lucide/svelte";
	import Seo from "$lib/components/seo.svelte";
	import { SITE_NAME, SITE_URL, absoluteUrl, DEFAULT_IMAGE } from "$lib/seo";
	import { products } from "$lib/data/products";

	let { data } = $props();

	// Produto ligado ao post: pelo campo "produto" do post ou pelo blogSlug do produto
	const produto = $derived(
		products.find((p) => p.slug === data.post.produto) ??
			products.find((p) => p.blogSlug === data.post.slug)
	);

	const articleJsonLd = $derived({
		"@context": "https://schema.org",
		"@type": "BlogPosting",
		headline: data.post.title,
		description: data.post.excerpt,
		image: absoluteUrl(data.post.image ?? DEFAULT_IMAGE),
		datePublished: data.post.date,
		dateModified: data.post.atualizado ?? data.post.date,
		...(produto ? { about: { "@type": "Thing", name: produto.nomeCompleto, url: `${SITE_URL}/produtos/${produto.slug}` } } : {}),
		inLanguage: "pt-BR",
		mainEntityOfPage: `${SITE_URL}/blog/${data.post.slug}`,
		author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
		publisher: {
			"@type": "Organization",
			name: SITE_NAME,
			logo: { "@type": "ImageObject", url: `${SITE_URL}/imgs/boost-logo.svg` }
		}
	});
</script>

<Seo
	title="{data.post.title} | Blog Boost"
	description={data.post.excerpt}
	path="/blog/{data.post.slug}"
	image={data.post.image}
	type="article"
	jsonLd={[
		articleJsonLd,
		{
			"@context": "https://schema.org",
			"@type": "BreadcrumbList",
			itemListElement: [
				{ "@type": "ListItem", position: 1, name: SITE_NAME, item: `${SITE_URL}/` },
				{ "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
				{ "@type": "ListItem", position: 3, name: data.post.title, item: `${SITE_URL}/blog/${data.post.slug}` }
			]
		}
	]}
/>

<article class="container mx-auto px-4 py-24 max-w-4xl">
    <Button href="/blog" variant="ghost" class="mb-8 pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground">
        <ArrowLeft size={20} />
        Voltar para o blog
    </Button>
    
    <header class="mb-10 text-center entra">
        <h1 class="text-3xl md:text-5xl font-bold mb-4 text-primary leading-tight">{data.post.title}</h1>
        <div class="text-muted-foreground font-medium">
            {new Date(data.post.date).toLocaleDateString('pt-BR', { day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
    </header>

    {#if data.post.image}
        <div class="w-full h-[300px] md:h-[400px] lg:h-[500px] overflow-hidden rounded-xl shadow-lg mb-12 bg-muted border entra entra-d1">
            <img src={data.post.image} alt={data.post.title} class="w-full h-full object-cover" fetchpriority="high" />
        </div>
    {/if}

    <div class="max-w-none text-lg leading-relaxed text-foreground/90 
        [&_p]:mb-6 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-4 
        [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-6 [&_li]:mb-2 [&_li]:pl-2
        [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-foreground [&_h3]:mt-8 [&_h3]:mb-3
        [&_ol]:list-decimal [&_ol]:pl-6 [&_ol]:mb-6 [&_a]:underline [&_a]:text-primary">
        <data.post.content />
    </div>

    {#if produto}
        <aside class="mt-12 rounded-xl border bg-card p-4 flex gap-4 items-center revela-sobe card-anima">
            <img src={produto.image} alt={produto.nomeCompleto} class="size-24 rounded-lg object-cover bg-white shrink-0" loading="lazy" />
            <div class="space-y-2">
                <p class="text-sm text-muted-foreground">Produto citado neste artigo</p>
                <p class="font-bold text-lg">{produto.nomeCompleto}</p>
                <Button href="/produtos/{produto.slug}" size="sm">Ver o produto</Button>
            </div>
        </aside>
    {/if}

    <hr class="my-8">

    <Button href="/blog" variant="ghost" class="mb-8 pl-0 hover:pl-2 transition-all gap-2 text-muted-foreground">
        <ArrowLeft size={20} />
        Voltar para o blog
    </Button>
</article>
