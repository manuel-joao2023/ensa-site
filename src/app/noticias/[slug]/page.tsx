import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NewsCard } from "@/components/sections/news-card";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { newsArticles } from "@/data/news";
import { formatDate } from "@/lib/utils";

type NewsPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return newsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: NewsPageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    return {};
  }

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/noticias/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      publishedTime: article.date,
      images: article.image ? [article.image] : undefined,
    },
  };
}

export default async function NoticiaPage({ params }: NewsPageProps) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const related = newsArticles.filter((item) => item.slug !== article.slug).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Notícias", href: "/noticias" }, { label: article.title }]}
        description={article.excerpt}
        eyebrow={article.category}
        icon="file"
        title={article.title}
      />
      <Section className="bg-white">
        <article className="mx-auto max-w-3xl">
          {article.image ? (
            <div className="relative mb-8 aspect-[16/9] overflow-hidden rounded-md">
              <Image alt="" className="object-cover" fill sizes="100vw" src={article.image} />
            </div>
          ) : null}
          <div className="mb-6 flex flex-wrap items-center gap-3 text-sm font-semibold text-muted">
            <time dateTime={article.date}>{formatDate(article.date)}</time>
            <span aria-hidden="true">•</span>
            <span>{article.category}</span>
          </div>
          <div className="space-y-5 text-lg leading-8 text-muted">
            {article.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 rounded-md border border-border bg-surface-strong p-5">
            <p className="text-sm font-semibold text-ink">Partilhar</p>
            <div className="mt-3 flex flex-wrap gap-3 text-sm text-brand">
              <Link href={`mailto:?subject=${encodeURIComponent(article.title)}`}>E-mail</Link>
              <Link href="/noticias">Voltar as noticias</Link>
            </div>
          </div>
        </article>
      </Section>
      <Section className="bg-surface-strong">
        <div className="mb-8 flex items-center gap-3">
          <Icon className="h-5 w-5 text-brand" name="file" />
          <h2 className="text-2xl font-bold text-ink">Notícias relacionadas</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {related.map((item) => (
            <NewsCard article={item} key={item.slug} />
          ))}
        </div>
      </Section>
    </>
  );
}
