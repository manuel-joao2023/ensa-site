import type { SearchItem } from "@/types/content";
import { agencies } from "@/data/agencies";
import { insuranceProducts } from "@/data/insurance";
import { investorDocuments } from "@/data/investors";
import { newsArticles } from "@/data/news";
import { digitalServices } from "@/data/services";

export const searchIndex: SearchItem[] = [
  ...insuranceProducts.map((product) => ({
    title: product.name,
    description: product.shortDescription,
    href: `/seguros/${product.slug}`,
    group: "Seguros" as const,
    keywords: [product.category, product.audience, product.name, product.description],
  })),
  ...digitalServices.map((service) => ({
    title: service.title,
    description: service.description,
    href: "/servicos",
    group: "Serviços" as const,
    keywords: [service.title, service.description, "digital", "reembolso", "apólice", "app"],
  })),
  ...newsArticles.map((article) => ({
    title: article.title,
    description: article.excerpt,
    href: `/noticias/${article.slug}`,
    group: "Notícias" as const,
    keywords: [article.category, article.title, article.excerpt],
  })),
  ...investorDocuments.map((document) => ({
    title: document.title,
    description: `${document.type} ${document.year}`,
    href: "/investidores",
    group: "Investidores" as const,
    keywords: [document.type, document.year, document.title, "relatorio", "investidor"],
  })),
  ...agencies.slice(0, 12).map((agency) => ({
    title: agency.name,
    description: `${agency.province} - ${agency.address}`,
    href: "/agencias",
    group: "Contactos" as const,
    keywords: [agency.province, agency.municipality, agency.name, agency.email],
  })),
  {
    title: "A ENSA",
    description: "Historia, missao, visao, valores, responsabilidade social e capital humano.",
    href: "/ensa",
    group: "Institucional",
    keywords: ["quem somos", "historia", "missao", "valores", "angola"],
  },
  {
    title: "Rede de Prestadores",
    description: "Pesquisa de prestadores de saúde por província, município, tipo e especialidade.",
    href: "/rede-prestadores",
    group: "Serviços",
    keywords: ["prestadores", "saúde", "clínica", "farmácia", "reembolso"],
  },
  {
    title: "Participar Sinistro",
    description: "Orientacao para comunicar sinistros e preparar documentos.",
    href: "/sinistros",
    group: "Serviços",
    keywords: ["sinistro", "automóvel", "acidente", "participação"],
  },
  {
    title: "Contactos",
    description: "Call center, WhatsApp, sede, reclamacoes, provedor e apoio ao investidor.",
    href: "/contactos",
    group: "Contactos",
    keywords: ["telefone", "email", "reclamacoes", "provedor", "investidor"],
  },
];
