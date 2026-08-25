import type { NavigationItem } from "@/types/content";

export const siteConfig = {
  name: "ENSA",
  legalName: "ENSA - Seguros de Angola, S.A., Sociedade Aberta",
  description:
    "Portal institucional moderno da ENSA com seguros para particulares, empresas, serviços digitais, agências, prestadores e investidores.",
  url: "https://www.ensa.co.ao",
  phone: "(+244) 923 165 000",
  pbx: ["(+244) 222 671 000", "(+244) 226 420 000"],
  email: "callcenter@ensa.co.ao",
  generalEmail: "geral@ensa.co.ao",
  investorEmail: "apoioaoinvestidor@ensa.co.ao",
  complaintsEmail: "reclamacoes@ensa.co.ao",
  ombudsmanEmail: "provedordocliente@ensa.co.ao",
  address:
    "Loanda Towers, Rua Gamal Abdel Nasser, Torres A e B, 1.º e 3.º pisos, Ingombota, Luanda, Angola",
  hours: "Segunda a Sexta, 08h00 - 16h00",
};

export const mainNavigation: NavigationItem[] = [
  {
    label: "Particulares",
    href: "/particulares",
    description: "Seguros para vida pessoal, família e património.",
    children: [
      { label: "Automóvel", href: "/seguros/seguro-automovel" },
      { label: "Saúde", href: "/seguros/seguro-saude" },
      { label: "Vida", href: "/seguros/seguro-vida" },
      { label: "Casa", href: "/seguros/multi-risco-habitacao" },
      { label: "Viagem", href: "/seguros/assistencia-viagem" },
      { label: "Fundo de Pensões", href: "/seguros/fundo-pensoes-futuro-garantido" },
    ],
  },
  {
    label: "Empresas",
    href: "/empresas",
    description: "Proteção para colaboradores, atividade e ativos empresariais.",
    children: [
      { label: "Acidentes de Trabalho", href: "/seguros/acidentes-trabalho-doencas-profissionais" },
      { label: "Saúde Empresas", href: "/seguros/saude-empresas" },
      { label: "Vida Grupo", href: "/seguros/vida-grupo" },
      { label: "Automóvel Frota", href: "/seguros/automovel-frota" },
      { label: "Responsabilidade Civil", href: "/seguros/responsabilidade-civil-empresas" },
    ],
  },
  {
    label: "Serviços",
    href: "/servicos",
    children: [
      { label: "ENSA Digital", href: "/servicos#ensa-digital" },
      { label: "Estado da Apólice", href: "/servicos#estado-apolice" },
      { label: "Participar Sinistro", href: "/sinistros" },
      { label: "Rede de Prestadores", href: "/rede-prestadores" },
    ],
  },
  {
    label: "A ENSA",
    href: "/ensa",
    children: [
      { label: "Quem Somos", href: "/ensa#quem-somos" },
      { label: "História", href: "/ensa#historia" },
      { label: "Missão e Valores", href: "/ensa#missao-valores" },
      { label: "Notícias", href: "/noticias" },
    ],
  },
  {
    label: "Investidores",
    href: "/investidores",
    children: [
      { label: "Informação Financeira", href: "/investidores#informacao-financeira" },
      { label: "Governo Societário", href: "/investidores#governo-societario" },
      { label: "Comunicados", href: "/investidores#comunicados" },
      { label: "Apoio ao Investidor", href: "/contactos#investidores" },
    ],
  },
  { label: "Agências", href: "/agencias" },
  { label: "Contactos", href: "/contactos" },
];

export const footerNavigation = {
  particulares: [
    { label: "Automóvel", href: "/seguros/seguro-automovel" },
    { label: "Saúde", href: "/seguros/seguro-saude" },
    { label: "Vida", href: "/seguros/seguro-vida" },
    { label: "Casa", href: "/seguros/multi-risco-habitacao" },
    { label: "Viagem", href: "/seguros/assistencia-viagem" },
  ],
  empresas: [
    { label: "Colaboradores", href: "/empresas#colaboradores" },
    { label: "Património", href: "/empresas#patrimonio" },
    { label: "Automóvel Frota", href: "/seguros/automovel-frota" },
    { label: "Responsabilidade", href: "/seguros/responsabilidade-civil-empresas" },
  ],
  ensa: [
    { label: "Quem Somos", href: "/ensa" },
    { label: "Notícias", href: "/noticias" },
    { label: "Capital Humano", href: "/ensa#capital-humano" },
    { label: "Responsabilidade Social", href: "/ensa#responsabilidade-social" },
  ],
  investidores: [
    { label: "Relatórios", href: "/investidores#informacao-financeira" },
    { label: "Governo Societário", href: "/investidores#governo-societario" },
    { label: "Comunicados", href: "/investidores#comunicados" },
    { label: "Indicadores", href: "/investidores#indicadores" },
  ],
  suporte: [
    { label: "Contactos", href: "/contactos" },
    { label: "Agências", href: "/agencias" },
    { label: "Rede de Prestadores", href: "/rede-prestadores" },
    { label: "Reclamacoes", href: "/contactos#reclamacoes" },
  ],
};
