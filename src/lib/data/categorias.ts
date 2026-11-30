// ============================================================
// CATEGORIAS — cada uma vira uma página em /categorias/<slug>
// ============================================================

export type Categoria = {
	slug: string;
	nome: string;
	/** Título e descrição que aparecem no Google */
	seoTitle: string;
	seoDescription: string;
	/** Frase curta para os cards */
	resumo: string;
	/** Texto da página (aceita HTML simples) */
	texto: string;
};

export const categorias: Categoria[] = [
	{
		slug: 'silicone-e-vedacao',
		nome: 'Silicone e vedação',
		seoTitle: 'Silicone Automotivo para Motor e Vedação | Boost',
		seoDescription:
			'Silicone RTV automotivo Boost para motor: formador de juntas de alta temperatura que veda contra óleo e água. Veja onde usar, como aplicar e onde comprar.',
		resumo: 'Silicone RTV de alta temperatura para formar juntas no motor e no câmbio.',
		texto:
			'O silicone automotivo do tipo <strong>RTV</strong> (que cura em temperatura ambiente) é usado para formar juntas entre peças do motor, do câmbio e do sistema de arrefecimento. Ele preenche pequenas imperfeições das superfícies e evita vazamentos de óleo, água e outros fluidos.<br><br>Na hora de escolher, confira três pontos: a <strong>temperatura máxima</strong> que o silicone aguenta, se ele <strong>resiste a óleo e ao líquido de arrefecimento</strong> e se é <strong>seguro para a sonda lambda</strong> (sensor de oxigênio).'
	},
	{
		slug: 'lubrificantes',
		nome: 'Lubrificantes',
		seoTitle: 'Óleo Lubrificante Multiuso em Spray | Boost',
		seoDescription:
			'Óleo lubrificante multiuso Boost em spray: lubrifica, protege contra ferrugem e ajuda a soltar parafusos e peças travadas. Veja para que serve e como usar.',
		resumo: 'Óleo multiuso em spray para lubrificar, proteger e soltar peças travadas.',
		texto:
			'O <strong>óleo lubrificante multiuso</strong> em spray é um dos produtos mais usados na oficina e em casa: lubrifica dobradiças e travas, ajuda a soltar parafusos e porcas travados pela ferrugem e deixa uma película que protege o metal contra a corrosão.<br><br>Por ser em spray, chega em lugares difíceis e é fácil de aplicar na quantidade certa.'
	},
	{
		slug: 'limpeza-automotiva',
		nome: 'Limpeza automotiva',
		seoTitle: 'Limpa Contato e Descarbonizante Automotivo | Boost',
		seoDescription:
			'Produtos Boost para limpeza automotiva: limpa contato para conectores elétricos e descarbonizante para TBI, válvulas e sistema de admissão.',
		resumo: 'Limpa contato e descarbonizante para a parte elétrica e a admissão do motor.',
		texto:
			'A sujeira, a umidade e o carbono acumulado causam muitos defeitos: mau contato em conectores, falhas na injeção, marcha lenta irregular e aumento do consumo.<br><br>O <strong>limpa contato</strong> limpa conectores e componentes elétricos e eletrônicos e seca rápido. O <strong>descarbonizante</strong> remove os depósitos de carbono do corpo de borboleta (TBI) e do sistema de admissão.'
	}
];

export function getCategoria(slug: string): Categoria | undefined {
	return categorias.find((c) => c.slug === slug);
}
