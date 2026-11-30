<script lang="ts">
	import type { Product } from '$lib/data/products';
	import { Button } from '$lib/components/ui/button';

	let { items }: { items: Product[] } = $props();
</script>

<div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
	{#each items as product}
		<div class="rounded-xl border bg-card overflow-hidden flex flex-col">
			<a href="/produtos/{product.slug}" class="aspect-square overflow-hidden block">
				<img
					src={product.image}
					alt={product.nomeCompleto}
					class="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
					loading="lazy"
				/>
			</a>
			<div class="p-4 flex flex-col gap-2 flex-1">
				<h3 class="text-lg font-bold">
					<a href="/produtos/{product.slug}" class="hover:text-primary">{product.name}</a>
				</h3>
				<p class="text-sm text-muted-foreground flex-1">{product.description}</p>
				<Button href="/produtos/{product.slug}" variant="outline" class="w-full">Saiba mais</Button>
			</div>
		</div>
	{/each}
</div>
