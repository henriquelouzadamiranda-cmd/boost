// ============================================================
// PRODUTOS — cada um vira uma página em /produtos/<slug>
// Para adicionar um produto novo, copie um bloco e altere.
// O sitemap, o rodapé e as páginas de categoria se atualizam sozinhos.
// ============================================================

export type Product = {
	slug: string;
	/** Nome curto (cards, menu, rodapé) */
	name: string;
	/** Nome completo mostrado no título da página (H1) */
	nomeCompleto: string;
	/** slug da categoria (ver categorias.ts) */
	categoria: string;
	/** Frase curta mostrada no card da página inicial */
	description: string;
	/** Título e descrição que aparecem no Google */
	seoTitle: string;
	seoDescription: string;
	/** Foto principal */
	image: string;
	/** Fotos extras (verso do rótulo, caixa, aplicação...). Opcional. */
	fotos?: string[];
	/** Texto "para que serve" (aceita HTML simples) */
	desc: string;
	/** Onde usar (lista) */
	ondeUsar: string[];
	/** Como usar, passo a passo */
	comoUsar: string[];
	/** Cuidados */
	cuidados: string[];
	/** Dados do produto (temperatura, conteúdo, cor...) */
	dados: { label: string; value: string }[];
	/** Dados da caixa (para distribuidores) */
	specs: { label: string; value: string }[];
	/** Perguntas frequentes */
	faq: { pergunta: string; resposta: string }[];
	/** slug do post do blog relacionado (opcional) */
	blogSlug?: string;
	/** Link do anúncio no Mercado Livre. Vazio = usa o link da loja (empresa.ts) */
	mercadoLivre?: string;
	/** Preço de venda ao consumidor (ex.: 39.9). Só preencha com o preço real.
	 *  Com preço, o Google pode mostrar o produto com preço nos resultados. */
	preco?: number;
	/** Código de barras (EAN/GTIN) da embalagem, se tiver */
	gtin?: string;
	/** Link (ou caminho em /static) da ficha técnica / FISPQ em PDF, se houver */
	fichaTecnica?: string;
};

const specsLata = [
	{ label: 'Latas por caixa', value: '24 latas' },
	{ label: 'Dimensões da caixa', value: '32 × 21,3 × 20,7 cm' },
	{ label: 'Peso bruto por caixa', value: '5,6 kg' }
];

const cuidadosAerossol = [
	'Produto em aerossol (lata pressurizada): não perfure, não queime e não exponha ao sol ou a calor forte, mesmo vazia.',
	'Não use perto de chamas, faíscas ou cigarro.',
	'Use em local ventilado e evite contato com os olhos e a pele.',
	'Mantenha fora do alcance de crianças e animais.',
	'Leia sempre o rótulo antes de usar.'
];

export const products: Product[] = [
	{
		slug: 'rtv-silicone',
		name: 'RTV Silicone',
		nomeCompleto: 'Silicone RTV Automotivo Alta Temperatura Boost',
		categoria: 'silicone-e-vedacao',
		description: 'Vedação perfeita e resistente.',
		seoTitle: 'Silicone RTV Automotivo Alta Temperatura 343 °C | Boost',
		seoDescription:
			'Silicone para motor Boost: formador de juntas de alta temperatura, trabalha até 315 °C com picos de 343 °C. Resiste a óleo e água. Cinza e preto.',
		image: '/imgs/boost_rtv-silicone.webp',
		desc: 'O <strong>RTV Silicone Boost</strong> é um silicone automotivo de alta temperatura, também chamado de <strong>formador de juntas</strong> ou "cola de silicone para motor". Ele substitui ou complementa juntas de papel, cortiça e borracha, vedando contra óleos, água aditivada com glicóis, graxas e fluidos em geral.<br><br>Resiste à alta temperatura e aos ciclos de aquecimento e resfriamento do motor: trabalha estável até <strong>315 °C</strong>, com picos de até <strong>343 °C</strong>. Tem alta flexibilidade e não danifica os sensores de oxigênio (sonda lambda).<br><br>Disponível nas cores <strong>cinza</strong> e <strong>preto</strong>.',
		ondeUsar: [
			'Tampa de válvulas',
			'Tampa de cárter',
			'Tampa de distribuição',
			'Caixa de câmbio',
			'Bomba d’água e termostato',
			'Coletor de admissão',
			'Cilindros',
			'Flanges do cubo de roda e do carburador',
			'Sensores de temperatura',
			'Injeção eletrônica'
		],
		comoUsar: [
			'Remova toda a junta velha e os restos de silicone das duas superfícies.',
			'Limpe e desengordure as superfícies e deixe secar bem. Silicone não gruda em peça com óleo.',
			'Corte o bico do aplicador no diâmetro do cordão que você precisa.',
			'Aplique um cordão contínuo e uniforme em uma das superfícies, contornando os furos dos parafusos por dentro.',
			'Monte as peças e aperte os parafusos de forma uniforme, no tempo indicado no rótulo.',
			'Espere a cura antes de colocar óleo ou água e ligar o motor. A cura total leva de 18 a 24 horas.'
		],
		cuidados: [
			'Use a quantidade certa: excesso de silicone pode escorrer para dentro do motor.',
			'Use em local ventilado e evite contato com os olhos.',
			'Feche bem o tubo depois de usar.',
			'Mantenha fora do alcance de crianças.',
			'Leia sempre o rótulo antes de usar.'
		],
		dados: [
			{ label: 'Tipo', value: 'Silicone RTV formador de juntas' },
			{ label: 'Cores', value: 'Cinza e preto' },
			{ label: 'Temperatura de trabalho', value: 'Até 315 °C' },
			{ label: 'Temperatura de pico', value: 'Até 343 °C' },
			{ label: 'Resiste a', value: 'Óleos, água aditivada com glicóis, graxas e fluidos em geral' },
			{ label: 'Cura total', value: '18 a 24 horas' },
			{ label: 'Conteúdo', value: 'Tubo de 105 g' }
		],
		specs: [
			{ label: 'Tubos por caixa', value: '144 tubos' },
			{ label: 'Dimensões da caixa', value: '50,5 × 26 × 43 cm' },
			{ label: 'Peso bruto por caixa', value: '21,5 kg' }
		],
		faq: [
			{
				pergunta: 'Silicone RTV serve como cola para motor?',
				resposta:
					'Ele não é uma cola estrutural: é um formador de juntas. Serve para vedar a união entre duas peças, como tampa de válvulas e cárter, evitando vazamentos.'
			},
			{
				pergunta: 'Qual temperatura o RTV Silicone Boost aguenta?',
				resposta: 'Ele trabalha estável até 315 °C, com picos de até 343 °C.'
			},
			{
				pergunta: 'Quanto tempo o silicone leva para secar?',
				resposta:
					'Ele seca e sela como uma junta. A cura total leva de 18 a 24 horas. Siga o rótulo para o tempo de montagem.'
			},
			{
				pergunta: 'Pode usar perto da sonda lambda?',
				resposta: 'Sim. O RTV Silicone Boost não danifica os sensores de oxigênio.'
			}
		],
		blogSlug: 'rtv-silicone-automotivo-vedacao-profissional-para-evitar-vazamentos-e-retrabalho',
		mercadoLivre: '', // cole aqui o link do anúncio
		fichaTecnica: '' // ex.: '/fichas/rtv-silicone.pdf'
	},
	{
		slug: 'oleo-lubrificante-gn-80',
		name: 'Óleo Lubrificante GN-80',
		nomeCompleto: 'Óleo Lubrificante Multiuso GN-80 Spray Boost',
		categoria: 'lubrificantes',
		description: 'Lubrifica, remove e protege.',
		seoTitle: 'Óleo Lubrificante Multiuso GN-80 Spray 250 ml | Boost',
		seoDescription:
			'Óleo lubrificante multiuso GN-80 Boost em spray: lubrifica, protege contra corrosão, remove óxidos e solta parafusos travados. Lata de 250 ml.',
		image: '/imgs/boost_oleo-lubrificante-gn-80.webp',
		desc: 'O <strong>Óleo Lubrificante GN-80 Boost</strong> é um spray supermultiuso com ação profissional para <strong>lubrificação</strong>, <strong>proteção anticorrosiva</strong> e <strong>desengorduramento</strong>. Sua fórmula remove óxidos e ajuda a soltar peças travadas, como parafusos, porcas e dobradiças.',
		ondeUsar: [
			'Parafusos e porcas travados ou enferrujados',
			'Dobradiças, travas e fechaduras de portas e capô',
			'Corrente de moto e bicicleta',
			'Ferramentas e peças metálicas guardadas',
			'Trilhos, mecanismos e articulações que rangem'
		],
		comoUsar: [
			'Agite a lata antes de usar.',
			'Borrife diretamente na peça. Use o canudinho para lugares estreitos.',
			'Em parafusos travados, espere alguns minutos para o produto penetrar e depois tente soltar.',
			'Movimente a peça para espalhar o óleo e remova o excesso com um pano.'
		],
		cuidados: cuidadosAerossol,
		dados: [
			{ label: 'Tipo', value: 'Óleo lubrificante multiuso em spray' },
			{ label: 'Funções', value: 'Lubrifica, protege contra corrosão, remove óxidos e desengordura' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' }
		],
		specs: specsLata,
		faq: [
			{
				pergunta: 'Para que serve o óleo multiuso GN-80?',
				resposta:
					'Para lubrificar, proteger o metal contra a ferrugem, remover óxidos e ajudar a soltar parafusos, porcas e dobradiças travados.'
			},
			{
				pergunta: 'Serve para soltar parafuso enferrujado?',
				resposta:
					'Sim. Borrife, espere alguns minutos para o produto penetrar na rosca e depois tente soltar.'
			}
		],
		blogSlug: 'oleo-lubrificante-gn-80-solucao-multiuso-para-manutencao-automotiva',
		mercadoLivre: '', // cole aqui o link do anúncio
		fichaTecnica: ''
	},
	{
		slug: 'limpa-contato',
		name: 'Limpa Contato',
		nomeCompleto: 'Limpa Contato Spray Automotivo Boost',
		categoria: 'limpeza-automotiva',
		description: 'Limpeza que restaura a performance elétrica.',
		seoTitle: 'Limpa Contato Spray Automotivo 250 ml | Boost',
		seoDescription:
			'Limpa contato Boost em spray: seca rápido e remove sujeira, poeira, óleo e umidade de conectores elétricos e eletrônicos de carros, motos e aparelhos.',
		image: '/imgs/boost_limpa-contato.webp',
		desc: 'O <strong>Limpa Contato Boost</strong> é um spray de ação instantânea feito para <strong>restaurar a condutividade</strong> e limpar contatos elétricos e eletrônicos. A fórmula de <strong>secagem rápida</strong> remove sujeira, poeira, óleo e gordura, protege contra a umidade e ajuda a evitar falhas elétricas. Também oferece proteção antiferrugem.',
		ondeUsar: [
			'Conectores e chicotes elétricos do carro e da moto',
			'Terminais e contatos de sensores',
			'Fusíveis, relés e seus soquetes',
			'Interruptores e botões',
			'Contatos de aparelhos eletrônicos'
		],
		comoUsar: [
			'Desligue o equipamento ou desconecte a bateria antes de limpar.',
			'Agite a lata e borrife diretamente no contato ou conector.',
			'Se precisar, use um pincel macio para soltar a sujeira.',
			'Espere o produto evaporar por completo antes de religar.'
		],
		cuidados: cuidadosAerossol,
		dados: [
			{ label: 'Tipo', value: 'Limpa contato em spray' },
			{ label: 'Secagem', value: 'Rápida' },
			{ label: 'Remove', value: 'Sujeira, poeira, óleo, gordura e umidade' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' }
		],
		specs: specsLata,
		faq: [
			{
				pergunta: 'Para que serve o limpa contato?',
				resposta:
					'Para limpar contatos elétricos e eletrônicos, removendo sujeira, óleo e umidade que causam mau contato e falhas.'
			},
			{
				pergunta: 'Pode usar com o equipamento ligado?',
				resposta:
					'Não. Desligue o equipamento ou desconecte a bateria e só religue depois que o produto evaporar por completo.'
			}
		],
		blogSlug: 'limpa-contato-automotivo-eficiencia-eletrica-e-protecao-contra-falhas',
		mercadoLivre: '', // cole aqui o link do anúncio
		fichaTecnica: ''
	},
	{
		slug: 'descarbonizante',
		name: 'Descarbonizante',
		nomeCompleto: 'Descarbonizante Automotivo Spray Boost',
		categoria: 'limpeza-automotiva',
		description: 'Limpeza profunda do sistema de admissão.',
		seoTitle: 'Descarbonizante Automotivo para TBI e Admissão | Boost',
		seoDescription:
			'Descarbonizante Boost: limpa corpo de borboleta (TBI), válvulas de admissão e bicos. Para motores a álcool, gasolina, diesel e flex. Seguro para a sonda lambda.',
		image: '/imgs/boost_descarbonizante.webp',
		desc: 'O <strong>Descarbonizante Boost</strong> é um limpador de alta performance para o <strong>corpo de borboleta (TBI)</strong>, as <strong>válvulas de admissão</strong> e os <strong>bicos injetores</strong>. Remove os depósitos de carbono e ajuda o motor a manter o bom funcionamento.<br><br>Foi desenvolvido para motores a álcool, gasolina, diesel e flex. Protege e lubrifica a válvula borboleta e é seguro para sensores de oxigênio (sonda lambda) e catalisadores.',
		ondeUsar: [
			'Corpo de borboleta (TBI)',
			'Válvula borboleta',
			'Válvulas de admissão e de controle de marcha lenta',
			'Bicos injetores',
			'Motores a álcool, gasolina, diesel e flex'
		],
		comoUsar: [
			'Com o motor desligado, retire a mangueira do filtro de ar para ter acesso ao corpo de borboleta.',
			'Agite a lata e borrife no corpo de borboleta e na válvula.',
			'Remova a sujeira solta com um pano ou pincel.',
			'Para bicos e válvulas, siga as instruções do rótulo.',
			'Recoloque as peças e espere o produto evaporar antes de dar a partida.',
			'Recomenda-se repetir a limpeza a cada 3 meses ou 5.000 km.'
		],
		cuidados: [
			'Em corpo de borboleta eletrônico, não force a borboleta com a mão.',
			...cuidadosAerossol
		],
		dados: [
			{ label: 'Tipo', value: 'Descarbonizante em spray' },
			{ label: 'Motores', value: 'Álcool, gasolina, diesel e flex' },
			{ label: 'Seguro para', value: 'Sonda lambda e catalisador' },
			{ label: 'Frequência recomendada', value: 'A cada 3 meses ou 5.000 km' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' }
		],
		specs: specsLata,
		faq: [
			{
				pergunta: 'Para que serve o descarbonizante?',
				resposta:
					'Para remover o carbono acumulado no corpo de borboleta, nas válvulas de admissão e nos bicos, que pode causar marcha lenta irregular e falhas.'
			},
			{
				pergunta: 'De quanto em quanto tempo usar o descarbonizante?',
				resposta: 'A recomendação é a cada 3 meses ou 5.000 km.'
			},
			{
				pergunta: 'Estraga a sonda lambda ou o catalisador?',
				resposta: 'Não. O Descarbonizante Boost é seguro para sensores de oxigênio e catalisadores.'
			}
		],
		blogSlug: 'descarbonizante-automotivo-limpeza-profunda-para-mais-desempenho-e-economia',
		mercadoLivre: '', // cole aqui o link do anúncio
		fichaTecnica: ''
	}
];

export function getProduct(slug: string): Product | undefined {
	return products.find((p) => p.slug === slug);
}

export function getProductsByCategoria(categoria: string): Product[] {
	return products.filter((p) => p.categoria === categoria);
}
