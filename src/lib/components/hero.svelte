<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { ChevronDownIcon, FileDownIcon } from '@lucide/svelte';

	const scrollToProducts = () => {
		const element = document.querySelector('#produtos');
		if (element) {
			element.scrollIntoView({ behavior: 'smooth' });
		}
	};
</script>

<svelte:head>
	<link rel="preconnect" href="https://images.unsplash.com" />
</svelte:head>

<section class="relative h-screen flex items-center justify-center overflow-hidden">
	<!-- Background Image with Overlay -->
	<div class="absolute inset-0 z-0">
		<img
			src="https://images.unsplash.com/photo-1593142927924-087946ba0a16?q=75&w=1470&auto=format&fit=crop"
			srcset="https://images.unsplash.com/photo-1593142927924-087946ba0a16?q=70&w=800&auto=format&fit=crop 800w, https://images.unsplash.com/photo-1593142927924-087946ba0a16?q=75&w=1470&auto=format&fit=crop 1470w, https://images.unsplash.com/photo-1593142927924-087946ba0a16?q=75&w=1920&auto=format&fit=crop 1920w"
			sizes="100vw"
			alt="Motor automotivo"
			class="w-full h-full object-cover hero-zoom"
			width="1470"
			height="980"
			fetchpriority="high"
			decoding="async"
		/>
		<div class="absolute inset-0 bg-linear-to-b from-black/70 via-black/60 to-background"></div>
	</div>

	<!-- Content -->
	<div class="relative z-10 container mx-auto px-4 text-center">
		<img src="/imgs/boost-logo.svg" alt="Boost" class="mx-auto pb-8 h-auto max-h-40 entra">
		<p class="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight entra entra-d1">A ESCOLHA SEGURA</p>
		<h1 class="text-xl md:text-2xl font-normal text-white/90 mb-8 max-w-2xl mx-auto entra entra-d2">
			Silicone RTV automotivo, limpa contato, descarbonizante e óleo multiuso Boost para distribuidoras, autopeças e oficinas em todo o Brasil.
		</h1>
		<div class="flex flex-col sm:flex-row gap-4 justify-center entra entra-d3">
			<Button size="lg" class="text-lg px-8 pulsa" onclick={scrollToProducts}
				>Conheça nossos produtos</Button
			>
			<Button
				href="/catalogo-boost.pdf"
				download
				size="lg"
				variant="outline"
				class="text-lg px-8 gap-2 bg-black/30 text-white border-white/60 hover:bg-white/10 hover:text-white"
			>
				<FileDownIcon class="size-5" /> Baixar catálogo
			</Button>
		</div>
	</div>

	<!-- Scroll Indicator -->
	<button
		onclick={scrollToProducts}
		class="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce"
	>
		<ChevronDownIcon class="size-8 text-white" />
	</button>
</section>
