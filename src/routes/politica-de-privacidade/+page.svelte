<script lang="ts">
	import Seo from '$lib/components/seo.svelte';
	import { empresa, linkWhatsapp } from '$lib/data/empresa';

	// Atualize esta data sempre que mudar o texto
	const atualizadoEm = '07/12/2026';
</script>

<Seo
	title="Política de Privacidade | Boost Auto Brasil"
	description="Como o site da Boost Auto Brasil trata os seus dados pessoais, de acordo com a Lei Geral de Proteção de Dados (LGPD)."
	path="/politica-de-privacidade"
/>

<article
	class="container mx-auto px-4 py-24 max-w-3xl leading-relaxed text-foreground/90 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-foreground [&_h2]:mt-10 [&_h2]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_li]:mb-2 [&_a]:underline"
>
	<h1 class="text-3xl md:text-5xl font-bold text-primary mb-4 entra">Política de Privacidade</h1>
	<p class="text-muted-foreground">Atualizada em {atualizadoEm}.</p>

	<p>
		Esta política explica quais dados pessoais o site <strong>boostautobrasil.com.br</strong> trata,
		para quê e quais são os seus direitos, de acordo com a Lei Geral de Proteção de Dados (Lei nº
		13.709/2018, a LGPD).
	</p>

	<h2>Quem é o responsável</h2>
	<p>
		{empresa.nome}{#if empresa.cnpj}, CNPJ {empresa.cnpj}{/if}{#if empresa.endereco}, {empresa.endereco}{:else},
			{empresa.cidade}{/if}. Para qualquer assunto sobre os seus dados, fale com a gente pelo e-mail
		<a href="mailto:{empresa.email}">{empresa.email}</a> ou pelo WhatsApp
		<a href={linkWhatsapp('Olá! Tenho uma dúvida sobre meus dados pessoais.')} target="_blank" rel="noopener noreferrer"
			>{empresa.whatsappExibicao}</a
		>.
	</p>

	<h2>Quais dados tratamos e para quê</h2>
	<ul>
		<li>
			<strong>Formulário "Seja revendedor":</strong> nome, nome da loja, CNPJ, cidade, telefone e
			mensagem. O site <strong>não guarda</strong> esses dados: eles só montam uma mensagem que abre no
			seu WhatsApp, e você decide se envia. Se enviar, usamos as informações para responder e negociar a
			revenda.
		</li>
		<li>
			<strong>Conversas pelo WhatsApp e e-mail:</strong> usamos o que você nos enviar para atender o
			seu pedido, tirar dúvidas e fazer vendas.
		</li>
		<li>
			<strong>Localização no mapa "Onde comprar":</strong> se você clicar para usar a sua localização,
			o navegador pede permissão. A posição é usada só no seu aparelho, para mostrar as lojas mais
			próximas, e não é enviada para a Boost.
		</li>
		<li>
			<strong>Estatísticas de visitas:</strong> contamos quantas pessoas visitam cada página
			(Cloudflare Web Analytics), de forma agregada, sem cookies e sem identificar você.
		</li>
	</ul>

	<h2>Cookies</h2>
	<p>
		Este site não usa cookies de propaganda nem de rastreamento. Os serviços de hospedagem e de
		segurança podem usar dados técnicos (como o endereço IP) apenas para entregar as páginas e proteger
		o site contra ataques.
	</p>

	<h2>Serviços de terceiros</h2>
	<p>Para o site funcionar, usamos estes serviços, que têm as próprias políticas de privacidade:</p>
	<ul>
		<li><strong>Cloudflare:</strong> hospedagem, segurança e estatísticas de visitas.</li>
		<li><strong>WhatsApp (Meta):</strong> quando você nos manda uma mensagem.</li>
		<li>
			<strong>OpenStreetMap e CARTO:</strong> mostram o mapa na página "Onde comprar" (recebem dados
			técnicos, como o IP, para carregar o mapa).
		</li>
		<li><strong>Instagram (Meta):</strong> apenas se você clicar no link do nosso perfil.</li>
	</ul>
	<p>Não vendemos nem alugamos os seus dados.</p>

	<h2>Por quanto tempo guardamos</h2>
	<p>
		Pelo tempo necessário para atender a sua solicitação e manter o relacionamento comercial, ou pelo
		prazo que a lei exigir (por exemplo, para fins fiscais).
	</p>

	<h2>Seus direitos</h2>
	<p>Pela LGPD, você pode pedir a qualquer momento:</p>
	<ul>
		<li>confirmação de que tratamos dados seus e acesso a eles;</li>
		<li>correção de dados incompletos ou errados;</li>
		<li>eliminação dos dados que não precisamos mais guardar por lei;</li>
		<li>informação sobre com quem compartilhamos os dados;</li>
		<li>revogação do consentimento, quando for o caso.</li>
	</ul>
	<p>
		É só pedir pelos contatos acima. Você também pode reclamar à Autoridade Nacional de Proteção de
		Dados (ANPD).
	</p>

	<h2>Mudanças nesta política</h2>
	<p>
		Podemos atualizar esta política quando o site mudar. A data no topo mostra a última atualização.
	</p>
</article>
