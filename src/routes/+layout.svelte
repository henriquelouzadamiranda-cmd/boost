<script lang="ts">
	import '../app.css';
	import { setApp } from '$lib/hooks/app.svelte.js';
	import Header from '$lib/components/header.svelte';
	import Footer from '$lib/components/footer.svelte';
	import WhatsappFlutuante from '$lib/components/whatsapp-flutuante.svelte';

	// Set app with dark mode enabled by default
	const app = setApp({ isDarkMode: true });
</script>

<svelte:head>
	<!-- Ícones em endereços fixos na raiz do site (o Google procura /favicon.ico e prefere ícones de 48px ou mais) -->
	<link rel="icon" href="/favicon.ico" sizes="48x48" />
	<link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192x192.png" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
	<link rel="manifest" href="/site.webmanifest" />
</svelte:head>

<div class={['min-h-screen bg-background text-foreground', app.isDarkMode && 'dark']}>
	<Header />
	<main>
		<slot />
	</main>
	<Footer />
	<WhatsappFlutuante />
</div>
