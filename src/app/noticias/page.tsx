import type { Metadata } from "next";
import { NewsList } from "@/components/sections/news-list";
import { NewsCard } from "@/components/sections/news-card";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { newsArticles } from "@/data/news";

export const metadata: Metadata = {
  title: "Notícias",
  description: "Notícias e atualidade ENSA com pesquisa, categorias e paginação.",
  alternates: { canonical: "/noticias" },
};

export default function NoticiasPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Notícias" }]}
        description="Destaques institucionais, capital humano, cultura, clientes e comunidade."
        eyebrow="Atualidade"
        icon="file"
        title="Notícias e Atualidade"
      />
      <Section className="bg-white">
        <SectionHeader eyebrow="Destaques" title="Ultimas noticias" />
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {newsArticles.slice(0, 3).map((article) => (
            <NewsCard article={article} featured key={article.slug} />
          ))}
        </div>
      </Section>
      <Section className="bg-surface-strong">
        <NewsList />
      </Section>
    </>
  );
}
