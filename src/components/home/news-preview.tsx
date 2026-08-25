import { NewsCard } from "@/components/sections/news-card";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { newsArticles } from "@/data/news";

export function NewsPreview() {
  return (
    <Section className="bg-white">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          description="Destaques recentes migrados da área de notícias oficial."
          eyebrow="Atualidade"
          title="Notícias ENSA"
        />
        <ButtonLink href="/noticias" variant="outline">
          Todas as notícias
          <Icon className="h-4 w-4" name="arrow-right" />
        </ButtonLink>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {newsArticles.slice(0, 3).map((article) => (
          <NewsCard article={article} key={article.slug} />
        ))}
      </div>
    </Section>
  );
}
