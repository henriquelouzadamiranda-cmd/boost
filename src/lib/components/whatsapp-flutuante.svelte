<script lang="ts">
	import { page } from '$app/state';
	import { IconBrandWhatsappFilled } from '@tabler/icons-svelte';
	import { linkWhatsapp } from '$lib/data/empresa';

	// Na página de um produto, a mensagem já vai com o nome do produto
	const mensagem = $derived(
		page.data?.product?.name
			? `Olá! Vim pelo site e quero saber mais sobre o ${page.data.product.name} Boost.`
			: 'Olá! Vim pelo site da Boost.'
	);
</script>

<a
	href={linkWhatsapp(mensagem)}
	target="_blank"
	rel="noopener noreferrer"
	aria-label="Fale com a Boost pelo WhatsApp"
	class="fixed bottom-6 right-6 md:bottom-10 md:right-10 z-40"
>
	<IconBrandWhatsappFilled class="w-12 h-12 text-green-400 hover:text-green-600 drop-shadow-lg" />
</a>
