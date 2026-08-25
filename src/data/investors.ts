import type { InvestorDocument } from "@/types/content";

export const investorPillars = [
  {
    title: "Governo Societário",
    items: ["Órgãos Sociais", "Comissões", "Estatuto", "Políticas", "Organograma"],
  },
  {
    title: "Informação ao Accionista",
    items: [
      "Plano Estrategico",
      "Assembleia Geral",
      "Informações Relevantes",
      "Apoio ao Investidor",
    ],
  },
  {
    title: "Informação Financeira",
    items: [
      "Relatório e Contas",
      "Relatório Trimestral",
      "Relatório Semestral",
      "Indicadores Financeiros",
      "Calendário de Divulgações",
    ],
  },
  {
    title: "Comunicados ao Mercado",
    items: ["Comunicados", "Informações Relevantes", "Inquérito de Satisfação"],
  },
];

export const investorDocuments: InvestorDocument[] = [
  { title: "Relatorio e Contas 2025", year: "2026", type: "Relatorio e Contas", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Declaracao dos Orgaos do Conselho de Administracao da ENSA", year: "2026", type: "Governance", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio e Contas 2024", year: "2025", type: "Relatorio e Contas", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Annual Report 2023", year: "2024", type: "Relatorio e Contas", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio e Contas 2023", year: "2024", type: "Relatorio e Contas", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio e Contas 2022", year: "2023", type: "Relatorio e Contas", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Demonstracoes Financeiras do 2.º Trimestre de 2026", year: "2026", type: "Trimestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio de Actividades 2.º Trimestre de 2026", year: "2026", type: "Trimestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio de Actividades 1.º Trimestre de 2026", year: "2026", type: "Trimestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Demonstracoes Financeiras do 1.º Trimestre de 2026", year: "2026", type: "Trimestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Declaracao dos MCA do 1.º semestre de 2026", year: "2026", type: "Semestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Relatorio de Gestao Intercalar 1.º Semestre 2026", year: "2026", type: "Semestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  { title: "Demonstracoes Financeiras do 1.º Semestre de 2026", year: "2026", type: "Semestral", note: "Documento listado no site oficial; PDF pendente de migracao." },
  {
    title: "Guia de Boas Praticas CMC",
    year: "2025",
    type: "Governance",
    href: "https://www.ensa.co.ao/accionistas/guia.de.boas.praticas.de.governacao.corporativa.pdf",
  },
  {
    title: "Convocatoria para Assembleia Geral Ordinaria de 2025",
    year: "2025",
    type: "Comunicado",
    href: "https://www.ensa.co.ao/accionistas/ensa.convocatoria.para.assembleia.geral.ordinaria_11.03.2025.pdf",
  },
];

export const investorHighlights = [
  { label: "Cotada na BODIVA", value: "desde 2024" },
  { label: "Accionistas apos IPO", value: "+1.200" },
  { label: "Quota estimada em Dez. 2024", value: "27%" },
  { label: "Resultado liquido 2024", value: "AOA 8,1 mil milhoes" },
];
