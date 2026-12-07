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
	/** Fotos extras (verso do rótulo, caixa, aplicação...), com descrição para o Google. Opcional. */
	fotos?: { src: string; alt: string }[];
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
		nomeCompleto: 'Silicone Boost para Motor – RTV Alta Temperatura',
		categoria: 'silicone-e-vedacao',
		description: 'Vedação perfeita e resistente.',
		seoTitle: 'Silicone Boost para Motor – RTV Alta Temperatura 343 °C',
		seoDescription:
			'Silicone automotivo RTV Boost: formador de juntas de alta temperatura para motor e vedação, até 315 °C com picos de 343 °C. Cinza e preto (black). 105 g.',
		image: '/imgs/boost_rtv-silicone.webp',
		fotos: [
			{ src: '/imgs/produtos/silicone-rtv-preto-boost.webp', alt: 'Silicone RTV Boost preto (black) 105 g' },
			{ src: '/imgs/produtos/silicone-rtv-boost-verso-instrucoes.webp', alt: 'Verso da embalagem do Silicone RTV Boost com instruções' }
		],
		desc: 'O <strong>RTV Silicone Boost</strong> é um silicone automotivo de alta temperatura, também chamado de <strong>formador de juntas</strong> ou "cola de silicone para motor". Ele substitui ou complementa juntas de papel, cortiça e borracha e funciona como <strong>silicone para vedação</strong> contra óleos, água aditivada com glicóis, graxas e fluidos em geral.<br><br>Resiste à alta temperatura e aos ciclos de aquecimento e resfriamento do motor: trabalha estável até <strong>315 °C</strong>, com picos de até <strong>343 °C</strong>. Tem alta flexibilidade e não danifica os sensores de oxigênio (sonda lambda).<br><br>Disponível nas cores <strong>cinza</strong> e <strong>preto</strong>.',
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
			'Remova a junta velha e deixe a superfície limpa e seca, livre de óleo e gordura.',
			'Com a parte de cima da tampa, perfure o lacre do tubo.',
			'Rosqueie o bico aplicador e corte a ponta.',
			'Aplique uma camada uniforme de silicone ao redor do perímetro ou da superfície.',
			'Monte as peças quando o silicone formar uma película, o que leva de 8 a 12 minutos.',
			'Remova o excesso da superfície.',
			'O silicone seca em 1 hora e cura totalmente entre 18 e 24 horas.'
		],
		cuidados: [
			'Use a quantidade certa: excesso de silicone pode escorrer para dentro do motor.',
			'O silicone ainda não curado irrita a pele e os olhos. Na pele, lave com água e sabão; nos olhos, lave com bastante água e procure atendimento médico.',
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
			{ label: 'Formação de película', value: '8 a 12 minutos' },
			{ label: 'Secagem', value: '1 hora' },
			{ label: 'Cura total', value: '18 a 24 horas' },
			{ label: 'Conteúdo', value: 'Tubo de 105 g (3,7 oz)' },
			{ label: 'Validade', value: '18 meses' }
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
					'Ele forma uma película em 8 a 12 minutos (hora de montar as peças), seca em 1 hora e cura totalmente entre 18 e 24 horas.'
			},
			{
				pergunta: 'Qual a diferença entre o silicone cinza e o preto?',
				resposta:
					'Só a cor. A embalagem dos dois traz as mesmas indicações e a mesma resistência à temperatura (até 343 °C).'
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
		nomeCompleto: 'Óleo Lubrificante Boost GN-80 Multiuso Spray',
		categoria: 'lubrificantes',
		description: 'Lubrifica, remove e protege.',
		seoTitle: 'Óleo Lubrificante Boost GN-80 Multiuso Spray 250 ml',
		seoDescription:
			'Óleo lubrificante multiuso e desengripante Boost GN-80 em spray: penetra, solta peças travadas, lubrifica e protege contra corrosão. Lata de 250 ml.',
		image: '/imgs/boost_oleo-lubrificante-gn-80.webp',
		fotos: [
			{ src: '/imgs/produtos/oleo-gn-80-boost-com-canudo.webp', alt: 'Óleo Lubrificante GN-80 Boost com canudo aplicador' },
			{ src: '/imgs/produtos/oleo-gn-80-boost-verso-rotulo.webp', alt: 'Verso do rótulo do Óleo Lubrificante GN-80 Boost' }
		],
		desc: 'O <strong>Óleo Lubrificante GN-80 Boost</strong> é um spray supermultiuso com ação profissional para <strong>lubrificação</strong>, <strong>proteção anticorrosiva</strong> e <strong>desengorduramento</strong>. Sua fórmula penetra na ferrugem e age como <strong>desengripante</strong>: remove óxidos e ajuda a soltar peças travadas, como parafusos, porcas e dobradiças.<br><br>São <strong>5 funções em um produto</strong>: penetra e solta a oxidação, elimina rangidos, limpa gordura e dissolve resíduos de adesivo, remove a umidade (ajudando a eliminar arcos elétricos e curtos-circuitos) e deixa um filme que protege o metal contra a corrosão.',
		ondeUsar: [
			'Parafusos e porcas travados ou enferrujados',
			'Dobradiças, travas e fechaduras de portas e capô',
			'Corrente de moto e bicicleta',
			'Ferramentas e peças metálicas guardadas',
			'Trilhos, mecanismos e articulações que rangem'
		],
		comoUsar: [
			'Agite a lata antes de usar.',
			'Borrife na superfície. Use o canudinho para lugares estreitos.',
			'Deixe agir por vários minutos. Em parafusos travados, depois disso tente soltar.',
			'Para proteger contra a oxidação, não limpe o excesso: ele forma o filme protetor.'
		],
		cuidados: cuidadosAerossol,
		dados: [
			{ label: 'Tipo', value: 'Óleo lubrificante multiuso em spray' },
			{ label: 'Funções', value: 'Lubrifica, remove óxidos (ferrugem), protege contra corrosão e elimina arcos elétricos' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' },
			{ label: 'Validade', value: '24 meses' }
		],
		specs: specsLata,
		faq: [
			{
				pergunta: 'Para que serve o óleo multiuso GN-80?',
				resposta:
					'Para lubrificar, proteger o metal contra a ferrugem, remover óxidos e ajudar a soltar parafusos, porcas e dobradiças travados.'
			},
			{
				pergunta: 'Qual a diferença entre lubrificante e desengripante?',
				resposta:
					'O desengripante penetra na ferrugem e na sujeira para soltar peças presas. O lubrificante diminui o atrito e o desgaste das peças que se movem. O GN-80 faz as duas coisas: penetra e solta a oxidação e, depois, deixa uma película que lubrifica e protege.'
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
		nomeCompleto: 'Limpa Contato Boost Spray Automotivo',
		categoria: 'limpeza-automotiva',
		description: 'Limpeza que restaura a performance elétrica.',
		seoTitle: 'Limpa Contato Boost Spray 250 ml',
		seoDescription:
			'Limpa contato elétrico Boost em spray: limpeza de componentes elétricos e eletrônicos de carros, motos e aparelhos. Seca rápido. Lata de 250 ml.',
		image: '/imgs/boost_limpa-contato.webp',
		fotos: [
			{ src: '/imgs/produtos/limpa-contato-boost-com-canudo.webp', alt: 'Limpa Contato Boost com canudo aplicador' },
			{ src: '/imgs/produtos/limpa-contato-boost-verso-rotulo.webp', alt: 'Verso do rótulo do Limpa Contato Boost' }
		],
		desc: 'O <strong>Limpa Contato Boost</strong> é um limpa contato elétrico em spray, de ação instantânea, feito para <strong>restaurar a condutividade</strong> e limpar contatos elétricos e eletrônicos. A fórmula de <strong>secagem rápida</strong> remove sujeira, poeira, óleo e gordura, protege contra a umidade e ajuda a evitar falhas elétricas. Também oferece proteção antiferrugem.',
		ondeUsar: [
			'Conectores e chicotes elétricos do carro e da moto',
			'Terminais e contatos de sensores',
			'Fusíveis, relés e seus soquetes',
			'Interruptores e botões',
			'Contatos de aparelhos eletrônicos'
		],
		comoUsar: [
			'Desligue ou desconecte o equipamento antes de limpar.',
			'Use em local ventilado.',
			'Aplique várias vezes até a área ficar completamente limpa.',
			'Se estiver muito sujo, remova a sujeira com uma escova de cerdas macias.',
			'Se houver condensação depois da aplicação, limpe com um pano ou flanela.',
			'Espere o produto secar por completo antes de religar.'
		],
		cuidados: cuidadosAerossol,
		dados: [
			{ label: 'Tipo', value: 'Limpa contato em spray' },
			{ label: 'Secagem', value: 'Rápida' },
			{ label: 'Remove', value: 'Sujeira, poeira, óleo, gordura e umidade' },
			{ label: 'Indicado para', value: 'Carros, motos e eletrônicos' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' },
			{ label: 'Validade', value: '24 meses' }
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
		nomeCompleto: 'Descarbonizante Boost – Limpa TBI e Admissão',
		categoria: 'limpeza-automotiva',
		description: 'Limpeza profunda do sistema de admissão.',
		seoTitle: 'Descarbonizante Boost – Limpa TBI e Admissão',
		seoDescription:
			'Descarbonizante automotivo Boost: limpa TBI, limpeza do corpo de borboleta e das válvulas de admissão. Flex, álcool, gasolina e diesel. Seguro para sonda lambda.',
		image: '/imgs/boost_descarbonizante.webp',
		fotos: [
			{ src: '/imgs/produtos/descarbonizante-boost-com-canudo.webp', alt: 'Descarbonizante Boost com canudo aplicador' },
			{ src: '/imgs/produtos/descarbonizante-boost-verso-rotulo.webp', alt: 'Verso do rótulo do Descarbonizante Boost com instruções' }
		],
		desc: 'O <strong>Descarbonizante Boost</strong> é um limpa TBI de alta performance, para a limpeza do o <strong>corpo de borboleta (TBI)</strong>, as <strong>válvulas de admissão</strong> e os <strong>bicos injetores</strong>. Remove os depósitos de carbono e ajuda o motor a manter o bom funcionamento.<br><br>Foi desenvolvido para motores a álcool, gasolina, diesel e flex. Protege e lubrifica a válvula borboleta e é seguro para sensores de oxigênio (sonda lambda) e catalisadores.',
		ondeUsar: [
			'Corpo de borboleta (TBI)',
			'Válvula borboleta',
			'Válvulas de admissão e de controle de marcha lenta',
			'Bicos injetores',
			'Motores a álcool, gasolina, diesel e flex'
		],
		comoUsar: [
			'Com o motor frio e desligado, encaixe o canudo no bico da lata.',
			'Retire a mangueira de entrada de ar do coletor de admissão.',
			'Coloque um pano para absorver o excesso de produto que possa escorrer.',
			'Borrife jatos no corpo de borboleta por cerca de 5 a 10 segundos, movendo a válvula borboleta com a mão.',
			'Recoloque a mangueira, retire o pano e descarte corretamente.',
			'Ligue o motor e deixe funcionar por 1 a 2 minutos.',
			'Repita a limpeza a cada 3 meses ou 5.000 km. O rótulo traz também um modo de aplicação com o motor ligado.'
		],
		cuidados: [
			'Nunca borrife com o motor quente.',
			'Não borrife no sensor de fluxo de massa de ar (MAF).',
			'Não use em excesso: isso pode dificultar a partida.',
			...cuidadosAerossol
		],
		dados: [
			{ label: 'Tipo', value: 'Descarbonizante em spray' },
			{ label: 'Motores', value: 'Álcool, gasolina, diesel e flex' },
			{ label: 'Seguro para', value: 'Sonda lambda e catalisador' },
			{ label: 'Frequência recomendada', value: 'A cada 3 meses ou 5.000 km' },
			{ label: 'Conteúdo', value: '250 ml / 155 g' },
			{ label: 'Validade', value: '24 meses' }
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
