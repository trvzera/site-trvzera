// Edite estes valores com seus custos e dados reais antes de abrir os pedidos.
export const catalogo = {
  preVisualizacao: true,
  whatsapp: '', // DDI + DDD + número, só dígitos.
  acrescimoPercentual: 80, // Padrão sobre o custo. Peças podem usar até 100% antes de promoções.
  custos: {
    filamentosPorKg: { PLA: 100, 'PLA fosco': 120 },
    potenciaMediaWatts: 120,
    energiaPorKwh: 1.10,
    maquinaPorHora: 2.50,
    maoDeObraPorHora: 30,
    embalagem: 3.50,
    reservaProducaoPercentual: 10,
  },
};

export const categorias = [
  { id: 'mesa', nome: 'Mesa e setup' },
  { id: 'decoracao', nome: 'Decoração' },
  { id: 'personalizados', nome: 'Personalizados' },
];

// A gramagem deve vir do fatiador e incluir suportes, purga e trocas de cor.
// minutosTrabalho cobre o tempo manual por unidade, separado das horas de máquina.
export const produtos = [
  {
    id: 'peixe-pescador-outer-wilds', nome: 'Tamboril de Outer Wilds', categoria: 'decoracao',
    descricao: 'Escultura decorativa do tamboril (Anglerfish) de Outer Wilds, com base de exposição e hastes pretas.',
    tags: ['Outer Wilds', 'Anglerfish', 'Jogos', 'Esculturas'],
    foto: 'peixe-pescador-outer-wilds.webp',
    alt: 'Vista em três quartos do esqueleto branco do tamboril sobre uma base com hastes pretas',
    fotosExtras: [
      { foto: 'tamboril-outer-wilds-lateral.webp', alt: 'Vista lateral do tamboril, mostrando a cabeça, a cauda e a base inteira' },
    ],
    medidas: { comprimento: 40, altura: 38 },
    filamentos: [
      { tipo: 'PLA', cor: 'Branco', gramas: 676 },
      { tipo: 'PLA', cor: 'Preto', gramas: 45 },
    ],
    minutosImpressao: 1656,
    minutosTrabalho: 20, // Estimativa de montagem para a prévia.
    precoFixo: 299.99,
    precoReferencia: 360,
  },
  {
    id: 'cranio-carnical-de-morte', nome: 'Crânio do Carniçal de Morte', categoria: 'decoracao',
    descricao: 'Peça decorativa inspirada em Ordem Paranormal, com o símbolo da Morte na testa.',
    tags: ['Ordem Paranormal', 'RPG', 'Crânio'],
    coresPersonalizaveis: true,
    foto: 'cranio-carnical-de-morte.webp',
    alt: 'Crânio branco com aberturas nos olhos e no nariz e símbolo circular na testa',
    filamentos: [{ tipo: 'PLA', cor: 'Branco', gramas: 134 }],
    minutosImpressao: 492,
    minutosTrabalho: 5, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'low-poly-cubone-skull', nome: 'Low Poly Cubone Skull', categoria: 'decoracao',
    descricao: 'Crânio decorativo do Cubone, de Pokémon, com formas geométricas em estilo low poly.',
    foto: 'cubone-cranio.webp',
    alt: 'Crânio branco do Cubone com facetas geométricas, segurado à luz natural',
    fotosExtras: [
      { foto: 'cubone-cranio-impressora.webp', alt: 'Crânio branco do Cubone sobre a mesa da impressora 3D' },
      { foto: 'cubone-cranio-mesa.webp', alt: 'Crânio branco do Cubone sobre uma mesa ao lado de flores' },
    ],
    tags: ['Pokémon', 'Cubone', 'Crânio', 'Low poly', 'Jogos'],
    filamentos: [{ tipo: 'PLA', cor: 'Branco', gramas: 488 }],
    minutosImpressao: 792,
    minutosTrabalho: 10, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'the-ancestral-pact-ymir', nome: 'The Ancestral Pact — Ymir and the Earth Demon', categoria: 'decoracao',
    descricao: 'Diorama de Attack on Titan com Ymir e o Demônio da Terra entre árvores retorcidas.',
    foto: 'the-ancestral-pact-ymir.webp',
    alt: 'Diorama cinza de Ymir diante de uma criatura com chifres, sobre uma base circular entre árvores',
    fotoInteira: true,
    tags: ['Attack on Titan', 'AoT', 'Shingeki no Kyojin', 'Ymir', 'Anime', 'Diorama'],
    coresPersonalizaveis: true,
    filamentos: [{ tipo: 'PLA', cor: 'Cinza', gramas: 225 }],
    minutosImpressao: 696,
    minutosTrabalho: 10, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'emblema-formula-1', nome: 'Emblema de Fórmula 1', categoria: 'decoracao',
    descricao: 'Emblema decorativo de Fórmula 1 em relevo, com base para exposição na mesa ou na estante.',
    foto: 'emblema-formula-1.webp',
    alt: 'Emblema vermelho da Fórmula 1 em relevo sobre uma base preta',
    tags: ['Fórmula 1', 'F1', 'Fórmula1', 'Automobilismo'],
    filamentos: [
      { tipo: 'PLA', cor: 'Vermelho', gramas: 76 },
      { tipo: 'PLA', cor: 'Preto', gramas: 33 },
    ],
    minutosImpressao: 180,
    minutosTrabalho: 5, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'suporte-de-fone', nome: 'Suporte de fone de ouvido', categoria: 'mesa',
    descricao: 'Suporte de mesa para deixar o fone à mão e organizar o setup. O fone da foto é ilustrativo.',
    foto: 'suporte-de-fone.webp',
    alt: 'Suporte preto de mesa com um fone de ouvido apoiado nele',
    tags: ['Headset', 'Fone', 'Suporte de mesa', 'Organização'],
    coresPersonalizaveis: true,
    filamentos: [{ tipo: 'PLA', cor: 'Preto', gramas: 115 }],
    minutosImpressao: 168,
    minutosTrabalho: 5, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'dragaozinho-para-setup', nome: 'Dragãozinho para setup', categoria: 'mesa',
    descricao: 'Miniatura de um dragão adormecido, com patas e cauda pendentes para decorar a borda do setup.',
    foto: 'dragaozinho-para-setup.webp',
    alt: 'Dragão preto adormecido com patas e cauda pendentes sobre a borda de uma impressora',
    tags: ['Dragão', 'Miniatura', 'Fantasia', 'Decoração'],
    filamentos: [{ tipo: 'PLA', cor: 'Preto', gramas: 22 }],
    minutosImpressao: 204,
    minutosTrabalho: 5, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'meccha-chameleon', nome: 'Meccha Chameleon — Kit de miniaturas', categoria: 'decoracao',
    descricao: 'Conjunto com nove miniaturas em PLA branco, com oito poses diferentes e uma figura em repouso.',
    foto: 'meccha-chameleon.webp',
    alt: 'Nove miniaturas brancas de Meccha Chameleon em poses variadas sobre uma mesa de madeira',
    fotoInteira: true,
    tags: ['Meccha Chameleon', 'Mecha Chameleon', 'Jogos', 'Miniaturas', 'Kit'],
    filamentos: [{ tipo: 'PLA', cor: 'Branco', gramas: 50 }],
    minutosImpressao: 354,
    minutosTrabalho: 5, // Estimativa de trabalho manual para a prévia.
  },
  {
    id: 'suporte-arco', nome: 'Suporte Arco', categoria: 'mesa', exemplo: true,
    descricao: 'Suporte de mesa para celular, com abertura para o cabo de carregamento.',
    foto: 'suporte-arco.webp', alt: 'Suporte azul para celular, com abertura para o cabo',
    filamentos: [{ tipo: 'PLA fosco', cor: 'Azul ardósia', gramas: 78 }],
    minutosImpressao: 150, minutosTrabalho: 6,
  },
  {
    id: 'vaso-onda', nome: 'Vaso Onda', categoria: 'decoracao', exemplo: true,
    descricao: 'Vaso texturizado para flores secas ou para decorar por si só.',
    foto: 'vaso-onda.webp', alt: 'Vaso lilás com textura ondulada e abertura no topo',
    filamentos: [{ tipo: 'PLA fosco', cor: 'Lilás', gramas: 115 }],
    minutosImpressao: 260, minutosTrabalho: 8,
  },
  {
    id: 'chaveiro-nome', nome: 'Chaveiro com nome', categoria: 'personalizados', exemplo: true,
    descricao: 'Uma tag com argola, personalizável com um nome ou uma palavra curta.',
    coresPersonalizaveis: true,
    foto: 'chaveiro-nome.webp', alt: 'Duas tags com argolas, nas cores lilás e azul',
    filamentos: [
      { tipo: 'PLA', cor: 'Lilás', gramas: 9 },
      { tipo: 'PLA', cor: 'Azul marinho', gramas: 6 },
      { tipo: 'PLA', cor: 'Creme', gramas: 3 },
    ],
    minutosImpressao: 45, minutosTrabalho: 5, custoExtra: 1.20,
  },
  {
    id: 'bandeja-pausa', nome: 'Bandeja Pausa', categoria: 'mesa', exemplo: true,
    descricao: 'Bandeja rasa para guardar chaves, fones e outros objetos pequenos.',
    foto: 'bandeja-pausa.webp', alt: 'Bandeja rasa cinza grafite, com bordas arredondadas',
    filamentos: [{ tipo: 'PLA fosco', cor: 'Cinza grafite', gramas: 95 }],
    minutosImpressao: 200, minutosTrabalho: 6,
  },
];
