import type { InsuranceProduct, ProductGroup } from "@/types/content";

const genericFaqs = [
  {
    question: "Posso contratar diretamente nesta versão do site?",
    answer:
      "Esta versão apresenta informação e encaminhamentos. A contratação online só deve ser ativada após integração oficial da ENSA.",
  },
  {
    question: "As coberturas apresentadas substituem as condições da apólice?",
    answer:
      "Não. As condições contratuais, capitais, limites e exclusões devem ser confirmados nos documentos oficiais da ENSA.",
  },
];

function product(
  data: Omit<InsuranceProduct, "benefits" | "coverages" | "forWhom" | "howItWorks" | "documents" | "faqs"> &
    Partial<Pick<InsuranceProduct, "benefits" | "coverages" | "forWhom" | "howItWorks" | "documents" | "faqs">>,
): InsuranceProduct {
  return {
    benefits: [
      "Orientação especializada ENSA",
      "Apoio por agência, contacto telefónico e canais digitais quando aplicável",
      "Estrutura preparada para informação contratual e documentos oficiais",
    ],
    coverages: [
      "Coberturas e limites a confirmar nas condições oficiais do produto",
      "Possibilidade de encaminhamento para simulação ou atendimento ENSA",
    ],
    forWhom:
      data.audience === "individual"
        ? "Pessoas e famílias que procuram proteção clara para o seu ciclo de vida."
        : "Empresas que precisam proteger pessoas, património, operações ou responsabilidade.",
    howItWorks: [
      "Escolha o produto e reveja a informação essencial.",
      "Prepare a documentação indicada pela ENSA.",
      "Peça informação, simule quando existir canal oficial ou contacte uma agência.",
    ],
    documents: [
      "Documento de identificação",
      "NIF quando aplicável",
      "Documentos específicos do risco segurado, a confirmar pela ENSA",
    ],
    faqs: genericFaqs,
    ...data,
  };
}

export const insuranceProducts: InsuranceProduct[] = [
  product({
    id: "seguro-saude",
    slug: "seguro-saude",
    name: "ENSA Saúde",
    audience: "individual",
    category: "Saúde",
    icon: "stethoscope",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=6",
    shortDescription: "Proteção de saúde para pessoas e famílias.",
    description:
      "Seguro de saúde ENSA para apoiar o acesso a cuidados e serviços clínicos através de condições contratuais oficiais.",
    coverages: [
      "Rede de prestadores quando aplicável ao plano contratado",
      "Apoio a autorizações e reembolsos conforme condições oficiais",
      "Consulta de informação através da App ENSA Saúde",
    ],
  }),
  product({
    id: "seguro-saude-yami",
    slug: "seguro-saude-yami",
    name: "ENSA Saúde Yami",
    audience: "individual",
    category: "Saúde",
    icon: "heart",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=19",
    shortDescription: "Solução de saúde da carteira ENSA para necessidades específicas.",
    description:
      "Produto de saúde listado oficialmente pela ENSA. Detalhes de plano, limites e elegibilidade devem ser migrados de fonte oficial.",
  }),
  product({
    id: "seguro-automovel",
    slug: "seguro-automovel",
    name: "ENSA Automóvel",
    audience: "individual",
    category: "Automóvel",
    icon: "car",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=20",
    shortDescription: "Proteção para si, para o seu veículo e para terceiros.",
    description:
      "O Seguro Automóvel da ENSA protege contra riscos associados à circulação de veículos, assegurando danos resultantes de acidentes de acordo com as garantias contratadas.",
    benefits: [
      "Proteção do veículo contra danos que venha a causar a terceiros",
      "Cumprimento da obrigatoriedade legal e proteção da mobilidade",
      "Reparação de danos independentemente da capacidade financeira do causador do sinistro",
      "Resolução em 72h de sinistros com valor até Kz 500.000,00, conforme informação oficial",
      "Centro de peritagem dedicado a sinistros de Clientes ENSA",
    ],
    coverages: [
      "Responsabilidade Civil Obrigatória",
      "Responsabilidade Civil Complementar",
      "Danos Próprios",
      "Proteção Jurídica",
      "Fenómenos da Natureza",
      "Furto ou Roubo",
      "Reboque ou Remoção do Veículo",
      "Assistência em Viagem Automóvel",
      "Ocupantes",
    ],
    forWhom:
      "Particulares e empresas que pretendem circular com proteção legal e opções adicionais para o veículo.",
    documents: [
      "Bilhete de Identidade",
      "Livrete ou Verbete",
      "Título do Registo de Propriedade ou Verbete",
      "Carta de Condução quando aplicável",
      "Número de contribuinte para empresas",
      "Factura do veículo para cobertura de danos próprios quando aplicável",
    ],
    faqs: [
      {
        question: "Que modalidades são indicadas no site oficial?",
        answer:
          "O site oficial apresenta modalidade obrigatória e facultativa. A facultativa acrescenta garantias como danos próprios, furto, roubo e fenómenos naturais, conforme contratação.",
      },
      {
        question: "Qual é o prazo indicado para participar sinistro automóvel?",
        answer:
          "A página oficial indica comunicação por escrito no mais curto espaço de tempo possível, nunca superior a oito dias a contar da ocorrência ou do conhecimento da ocorrência.",
      },
    ],
  }),
  product({
    id: "seguro-fronteira",
    slug: "seguro-fronteira",
    name: "ENSA Fronteira",
    audience: "individual",
    category: "Automóvel",
    icon: "globe",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=32",
    shortDescription: "Seguro automóvel associado à circulação transfronteiriça.",
    description:
      "Produto automóvel listado oficialmente pela ENSA. As condições de validade territorial devem ser confirmadas nos documentos oficiais.",
  }),
  product({
    id: "seguro-vida",
    slug: "seguro-vida",
    name: "ENSA Vida",
    audience: "individual",
    category: "Vida",
    icon: "heart",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=21",
    shortDescription: "Proteção financeira para quem mais importa.",
    description:
      "Seguro de vida listado pela ENSA para apoiar a proteção financeira de pessoas e famílias.",
  }),
  product({
    id: "multi-risco-habitacao",
    slug: "multi-risco-habitacao",
    name: "ENSA Multi-Risco Habitação",
    audience: "individual",
    category: "Casa",
    icon: "home",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=24",
    shortDescription: "Proteção para habitação e património familiar.",
    description:
      "Seguro de habitação da carteira ENSA para proteção da casa e riscos associados, conforme condições contratadas.",
  }),
  product({
    id: "acidentes-pessoais",
    slug: "acidentes-pessoais",
    name: "ENSA Acidentes Pessoais",
    audience: "individual",
    category: "Outros",
    icon: "life-buoy",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=28",
    shortDescription: "Proteção individual em caso de acidente.",
    description:
      "Produto ENSA para apoio perante eventos acidentais, de acordo com capitais e garantias contratadas.",
  }),
  product({
    id: "acidentes-pessoais-viagem",
    slug: "acidentes-pessoais-viagem",
    name: "ENSA Acidentes Pessoais em Viagem",
    audience: "individual",
    category: "Viagem",
    icon: "plane",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=29",
    shortDescription: "Proteção pessoal para deslocações.",
    description:
      "Produto ENSA para acidentes pessoais durante viagem, com condicoes a confirmar na documentacao oficial.",
  }),
  product({
    id: "assistencia-viagem",
    slug: "assistencia-viagem",
    name: "ENSA Assistência em Viagem",
    audience: "individual",
    category: "Viagem",
    icon: "plane",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=31",
    shortDescription: "Assistência para viajar com mais tranquilidade.",
    description:
      "Produto ENSA de assistencia em viagem para apoiar deslocacoes, conforme ambito e limites contratados.",
  }),
  product({
    id: "assistencia-estudantes",
    slug: "assistencia-estudantes",
    name: "ENSA Assistência a Estudantes",
    audience: "individual",
    category: "Outros",
    icon: "graduation",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=30",
    shortDescription: "Apoio para estudantes em contexto de deslocacao ou permanencia.",
    description:
      "Produto ENSA para estudantes, com detalhes de elegibilidade e assistencias a migrar de fonte oficial.",
  }),
  product({
    id: "auxilio-funeral",
    slug: "auxilio-funeral",
    name: "ENSA Auxilio Funeral",
    audience: "individual",
    category: "Outros",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=1",
    shortDescription: "Apoio em momentos familiares sensíveis.",
    description:
      "Produto ENSA listado oficialmente para auxilio funeral, sujeito as condicoes contratuais aplicaveis.",
  }),
  product({
    id: "embarcacoes-recreio",
    slug: "embarcacoes-recreio",
    name: "ENSA Embarcacoes de Recreio",
    audience: "individual",
    category: "Outros",
    icon: "ship",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=33",
    shortDescription: "Proteção para embarcações de recreio.",
    description:
      "Produto ENSA para embarcacoes de recreio, com garantias a confirmar nos documentos oficiais.",
  }),
  product({
    id: "responsabilidade-civil-privada",
    slug: "responsabilidade-civil-privada",
    name: "ENSA Resp. Civil Privada",
    audience: "individual",
    category: "Outros",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=27",
    shortDescription: "Proteção para responsabilidades da vida privada.",
    description:
      "Seguro de responsabilidade civil privada listado pela ENSA para situacoes previstas nas condicoes contratadas.",
  }),
  product({
    id: "fundo-pensoes-futuro-garantido",
    slug: "fundo-pensoes-futuro-garantido",
    name: "ENSA Fundo de Pensoes Futuro Garantido",
    audience: "individual",
    category: "Fundo Pensões",
    icon: "banknote",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=26",
    shortDescription: "Planeamento do futuro com uma solução ENSA.",
    description:
      "Fundo de pensões listado oficialmente pela ENSA. Rentabilidades, regras e elegibilidade devem ser confirmadas em documentos oficiais.",
  }),
  product({
    id: "fundo-pensoes-reforma-tranquila",
    slug: "fundo-pensoes-reforma-tranquila",
    name: "ENSA Fundo de Pensoes Reforma Tranquila",
    audience: "individual",
    category: "Fundo Pensões",
    icon: "banknote",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=25",
    shortDescription: "Solução para apoiar a preparação da reforma.",
    description:
      "Fundo de pensões listado oficialmente pela ENSA. As condições devem ser verificadas em informação contratual oficial.",
  }),
  product({
    id: "ensa-sdd",
    slug: "ensa-sdd",
    name: "ENSA SDD",
    audience: "individual",
    category: "Serviços",
    icon: "clipboard",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=56",
    shortDescription: "Servico ENSA listado nos menus de particulares e empresas.",
    description:
      "Serviço listado oficialmente pela ENSA. A descrição funcional deve ser completada com conteúdo oficial.",
  }),
  product({
    id: "acidentes-trabalho-doencas-profissionais",
    slug: "acidentes-trabalho-doencas-profissionais",
    name: "Acidentes de Trabalho e Doenças Profissionais",
    audience: "business",
    category: "Pessoas",
    icon: "briefcase",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=34",
    shortDescription: "Proteção obrigatória e apoio a colaboradores.",
    description:
      "Seguro empresarial ENSA para acidentes de trabalho e doencas profissionais, conforme enquadramento legal e contratual.",
  }),
  product({
    id: "escolar",
    slug: "escolar",
    name: "Escolar",
    audience: "business",
    category: "Pessoas",
    icon: "graduation",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=35",
    shortDescription: "Proteção para contexto escolar.",
    description:
      "Produto ENSA para acidentes pessoais em ambiente escolar, com detalhes a validar em fonte oficial.",
  }),
  product({
    id: "saude-empresas",
    slug: "saude-empresas",
    name: "Saúde",
    audience: "business",
    category: "Pessoas",
    icon: "stethoscope",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=36",
    shortDescription: "Benefício de saúde para equipas.",
    description:
      "Solução ENSA de saúde para empresas e colaboradores, sujeita às condições de plano contratado.",
  }),
  product({
    id: "vida-grupo",
    slug: "vida-grupo",
    name: "Vida Grupo",
    audience: "business",
    category: "Pessoas",
    icon: "users",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=37",
    shortDescription: "Proteção de vida para grupos e equipas.",
    description:
      "Seguro de vida grupo listado pela ENSA para empresas, conforme garantias e capitais acordados.",
  }),
  product({
    id: "aereo-tripulacoes",
    slug: "aereo-tripulacoes",
    name: "Aereo Tripulacoes",
    audience: "business",
    category: "Mobilidade",
    icon: "plane",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=38",
    shortDescription: "Proteção especializada para tripulações.",
    description:
      "Produto ENSA do segmento aereo, com condicoes especificas a confirmar em documentacao oficial.",
  }),
  product({
    id: "automovel-frota",
    slug: "automovel-frota",
    name: "Automóvel Frota",
    audience: "business",
    category: "Mobilidade",
    icon: "car",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=40",
    shortDescription: "Gestão de proteção para frotas empresariais.",
    description:
      "Seguro automóvel para frotas empresariais, aproveitando a estrutura de proteção automóvel ENSA.",
  }),
  product({
    id: "aviacao",
    slug: "aviacao",
    name: "Aviacao",
    audience: "business",
    category: "Mobilidade",
    icon: "plane",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=39",
    shortDescription: "Seguro especializado para atividade de aviacao.",
    description:
      "Produto ENSA para riscos ligados a aviacao, sujeito a analise tecnica e condicoes especificas.",
  }),
  product({
    id: "aeronaves",
    slug: "aeronaves",
    name: "Aeronaves",
    audience: "business",
    category: "Património e Engenharia",
    icon: "plane",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=51",
    shortDescription: "Proteção para aeronaves e riscos associados.",
    description:
      "Produto especializado ENSA para aeronaves, com informacao contratual a migrar de fonte oficial.",
  }),
  product({
    id: "engenharia-construcao",
    slug: "engenharia-construcao",
    name: "Engenharia e Construcao",
    audience: "business",
    category: "Património e Engenharia",
    icon: "building",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=42",
    shortDescription: "Proteção para obras, engenharia e projetos.",
    description:
      "Seguro ENSA para riscos de engenharia e construção, de acordo com análise técnica e apólice contratada.",
  }),
  product({
    id: "engenharia-equipamentos-electronicos",
    slug: "engenharia-equipamentos-electronicos",
    name: "Engenharia Equipamentos Electronicos",
    audience: "business",
    category: "Património e Engenharia",
    icon: "clipboard",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=43",
    shortDescription: "Proteção para equipamentos electrónicos.",
    description:
      "Produto ENSA para equipamentos electronicos, com ambito e exclusoes a validar em documentacao oficial.",
  }),
  product({
    id: "estruturas",
    slug: "estruturas",
    name: "Estruturas",
    audience: "business",
    category: "Património e Engenharia",
    icon: "building",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=45",
    shortDescription: "Seguro para estruturas e ativos fisicos.",
    description:
      "Produto ENSA para estruturas, sujeito a avaliacao tecnica do risco.",
  }),
  product({
    id: "incendios-riscos-industriais",
    slug: "incendios-riscos-industriais",
    name: "Incêndios e Riscos Industriais",
    audience: "business",
    category: "Património e Engenharia",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=49",
    shortDescription: "Proteção contra incêndio e riscos industriais.",
    description:
      "Seguro ENSA para patrimonio e operacoes industriais, conforme condicoes contratadas.",
  }),
  product({
    id: "maquinas-equipamentos",
    slug: "maquinas-equipamentos",
    name: "Maquinas / Equipamentos",
    audience: "business",
    category: "Património e Engenharia",
    icon: "clipboard",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=41",
    shortDescription: "Proteção para máquinas e equipamentos.",
    description:
      "Produto ENSA para maquinas e equipamentos, com avaliacao e coberturas a confirmar oficialmente.",
  }),
  product({
    id: "maritimo-cascos",
    slug: "maritimo-cascos",
    name: "Maritimo Cascos",
    audience: "business",
    category: "Património e Engenharia",
    icon: "ship",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=50",
    shortDescription: "Proteção para cascos e atividade marítima.",
    description:
      "Produto maritimo ENSA para riscos especializados, com detalhes a validar nos documentos oficiais.",
  }),
  product({
    id: "mineiro",
    slug: "mineiro",
    name: "Mineiro",
    audience: "business",
    category: "Setores Especializados",
    icon: "building",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=48",
    shortDescription: "Seguro para riscos do setor mineiro.",
    description:
      "Produto ENSA para setor mineiro, dependente de avaliacao especializada do risco.",
  }),
  product({
    id: "montagens",
    slug: "montagens",
    name: "Montagens",
    audience: "business",
    category: "Património e Engenharia",
    icon: "clipboard",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=44",
    shortDescription: "Proteção para projetos de montagem.",
    description:
      "Seguro de engenharia ENSA para montagens, sujeito a condicoes tecnicas e contratuais.",
  }),
  product({
    id: "petroquimica",
    slug: "petroquimica",
    name: "Petroquímica",
    audience: "business",
    category: "Setores Especializados",
    icon: "building",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=47",
    shortDescription: "Proteção para riscos petroquímicos.",
    description:
      "Produto ENSA para riscos especializados de petroquimica, com avaliacao tecnica necessaria.",
  }),
  product({
    id: "quebra-maquinas",
    slug: "quebra-maquinas",
    name: "Quebra de Maquinas",
    audience: "business",
    category: "Património e Engenharia",
    icon: "clipboard",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=46",
    shortDescription: "Proteção para avarias e quebra de máquinas.",
    description:
      "Produto ENSA para quebra de maquinas, conforme condicoes e exclusoes contratadas.",
  }),
  product({
    id: "roubo",
    slug: "roubo",
    name: "Roubo",
    audience: "business",
    category: "Património e Engenharia",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=52",
    shortDescription: "Proteção patrimonial contra roubo.",
    description:
      "Seguro ENSA para riscos de roubo, sujeito a condições de segurança e apólice.",
  }),
  product({
    id: "responsabilidade-civil-eventos-desportivos",
    slug: "responsabilidade-civil-eventos-desportivos",
    name: "Desportivo e Responsabilidade Civil Eventos Desportivos",
    audience: "business",
    category: "Responsabilidade",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=55",
    shortDescription: "Responsabilidade civil para contexto desportivo.",
    description:
      "Produto ENSA para eventos desportivos e responsabilidade civil associada.",
  }),
  product({
    id: "responsabilidade-civil-transportador",
    slug: "responsabilidade-civil-transportador",
    name: "Responsabilidade Civil do Transportador",
    audience: "business",
    category: "Responsabilidade",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=54",
    shortDescription: "Proteção para responsabilidade de transportadores.",
    description:
      "Seguro ENSA para responsabilidade civil do transportador, com ambito a confirmar nas condicoes oficiais.",
  }),
  product({
    id: "responsabilidade-civil-empresas",
    slug: "responsabilidade-civil-empresas",
    name: "Responsabilidade Civil Empresas",
    audience: "business",
    category: "Responsabilidade",
    icon: "shield",
    legacyUrl: "https://www.ensa.co.ao/produto.php?id=53",
    shortDescription: "Proteção da empresa perante responsabilidades civis.",
    description:
      "Seguro ENSA para responsabilidade civil empresarial, sujeito ao tipo de atividade e condicoes contratadas.",
  }),
];

export const individualProducts = insuranceProducts.filter((productItem) => productItem.audience === "individual");
export const businessProducts = insuranceProducts.filter((productItem) => productItem.audience === "business");

export function getProductBySlug(slug: string) {
  return insuranceProducts.find((productItem) => productItem.slug === slug);
}

export function groupProducts(products: InsuranceProduct[]): ProductGroup[] {
  const groups = new Map<string, InsuranceProduct[]>();

  for (const productItem of products) {
    groups.set(productItem.category, [...(groups.get(productItem.category) ?? []), productItem]);
  }

  return Array.from(groups.entries()).map(([title, items]) => ({
    title,
    description:
      title === "Pessoas"
        ? "Soluções para proteger equipas, colaboradores e grupos."
        : title === "Património e Engenharia"
          ? "Coberturas para ativos físicos, obras, máquinas e operações técnicas."
          : title === "Responsabilidade"
            ? "Proteção para responsabilidades da atividade empresarial."
            : "Produtos ENSA organizados por necessidade.",
    products: items,
  }));
}

export const quickAccess = [
  {
    title: "Automóvel",
    description: "Proteção para si, para o seu veículo e para terceiros.",
    href: "/seguros/seguro-automovel",
    icon: "car" as const,
  },
  {
    title: "Saúde",
    description: "Acesso organizado a cuidados, prestadores e apoio ENSA.",
    href: "/seguros/seguro-saude",
    icon: "stethoscope" as const,
  },
  {
    title: "Vida",
    description: "Proteção financeira para a família e planos futuros.",
    href: "/seguros/seguro-vida",
    icon: "heart" as const,
  },
  {
    title: "Casa",
    description: "Cuidado para a habitação e património familiar.",
    href: "/seguros/multi-risco-habitacao",
    icon: "home" as const,
  },
  {
    title: "Viagem",
    description: "Assistência para deslocações com maior tranquilidade.",
    href: "/seguros/assistencia-viagem",
    icon: "plane" as const,
  },
  {
    title: "Acidentes",
    description: "Resposta para eventos inesperados do dia a dia.",
    href: "/seguros/acidentes-pessoais",
    icon: "life-buoy" as const,
  },
  {
    title: "Reforma",
    description: "Soluções de fundo de pensões listadas pela ENSA.",
    href: "/seguros/fundo-pensoes-reforma-tranquila",
    icon: "banknote" as const,
  },
  {
    title: "Empresas",
    description: "Proteção para equipas, património e operações.",
    href: "/empresas",
    icon: "briefcase" as const,
  },
];

export const finderOptions = [
  { label: "O meu carro", href: "/seguros/seguro-automovel", icon: "car" as const },
  { label: "A minha saúde", href: "/seguros/seguro-saude", icon: "stethoscope" as const },
  { label: "A minha família", href: "/seguros/seguro-vida", icon: "heart" as const },
  { label: "A minha casa", href: "/seguros/multi-risco-habitacao", icon: "home" as const },
  { label: "A minha viagem", href: "/seguros/assistencia-viagem", icon: "plane" as const },
  { label: "A minha empresa", href: "/empresas", icon: "briefcase" as const },
];
