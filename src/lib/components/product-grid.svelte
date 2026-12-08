<script lang="ts">
	import type { Product } from '$lib/data/products';
	import { getCategoria } from '$lib/data/categorias';
	import { Button } from '$lib/components/ui/button';

	let { items, mostrarCategoria = false }: { items: Product[]; mostrarCategoria?: boolean } =
		$props();
</script>

<!-- Cards centralizados: com poucos produtos não sobra espaço vazio de um lado só -->
<div class="flex flex-wrap justify-center gap-6 sequencia">
	{#each items as product}
		{@const cat = getCategoria(product.categoria)}
		<div
			class="card-anima rounded-xl border bg-card overflow-hidden flex flex-col w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(25%-1.125rem)] max-w-sm"
		>
			<a href="/produtos/{product.slug}" class="aspect-square overflow-hidden block bg-white">
				<img
					src={product.image}
					alt={product.nomeCompleto}
					class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
					loading="lazy"
					decoding="async"
				/>
			</a>
			<div class="p-4 flex flex-col gap-2 flex-1">
				{#if mostrarCategoria && cat}
					<a
						href="/categorias/{cat.slug}"
						class="text-xs uppercase tracking-wide text-primary hover:underline">{cat.nome}</a
					>
				{/if}
				<h3 class="text-lg font-bold">
					<a href="/produtos/{product.slug}" class="hover:text-primary">{product.name}</a>
				</h3>
				<p class="text-sm text-muted-foreground flex-1">{product.description}</p>
				<Button href="/produtos/{product.slug}" variant="outline" class="w-full">Saiba mais</Button>
			</div>
		</div>
	{/each}
</div>
