<script>
	import Hero from '$lib/components/hero.svelte';
	import About from '$lib/components/about.svelte';
	import Benefits from '$lib/components/benefits.svelte';
	import Products from '$lib/components/products.svelte';
	import Contact from '$lib/components/contact.svelte';
	import Location from '$lib/components/location.svelte';
	import Seo from '$lib/components/seo.svelte';
	import { organizationJsonLd, websiteJsonLd } from '$lib/seo';

	const jsonLd = [organizationJsonLd, websiteJsonLd];
</script>

<Seo
	title="Boost | Silicone RTV Automotivo, Limpa Contato e Descarbonizante"
	description="Boost: silicone automotivo RTV de alta temperatura, limpa contato elétrico, descarbonizante (limpa TBI) e óleo lubrificante multiuso GN-80. Encontre lojas ou seja revendedor."
	path="/"
	{jsonLd}
/>

<Hero />
<About />
<Benefits />
<Products />
<Location />
<Contact />

