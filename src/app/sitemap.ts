import type { MetadataRoute } from "next";
import { insuranceProducts } from "@/data/insurance";
import { newsArticles } from "@/data/news";
import { siteConfig } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/particulares",
    "/empresas",
    "/servicos",
    "/agencias",
    "/rede-prestadores",
    "/sinistros",
    "/ensa",
    "/investidores",
    "/noticias",
    "/contactos",
    "/ajuda",
    "/privacidade",
    "/cookies",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${siteConfig.url}${route}`,
      lastModified: new Date(),
    })),
    ...insuranceProducts.map((product) => ({
      url: `${siteConfig.url}/seguros/${product.slug}`,
      lastModified: new Date(),
    })),
    ...newsArticles.map((article) => ({
      url: `${siteConfig.url}/noticias/${article.slug}`,
      lastModified: new Date(`${article.date}T00:00:00`),
    })),
  ];
}
