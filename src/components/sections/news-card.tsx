import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/utils";
import type { NewsArticle } from "@/types/content";

export function NewsCard({ article, featured = false }: { article: NewsArticle; featured?: boolean }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-md border border-border bg-white transition hover:-translate-y-1 hover:shadow-[var(--shadow-soft)]">
      {article.image ? (
        <div className={featured ? "relative aspect-[16/8]" : "relative aspect-[16/10]"}>
          <Image alt="" className="object-cover transition duration-500 group-hover:scale-105" fill sizes="(min-width: 1024px) 33vw, 100vw" src={article.image} />
        </div>
      ) : null}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-2 text-xs font-bold uppercase tracking-[0.12em] text-brand-red">
          <span>{article.category}</span>
          <span aria-hidden="true">•</span>
          <time dateTime={article.date}>{formatDate(article.date)}</time>
        </div>
        <h3 className="mt-3 text-lg font-bold leading-snug text-ink">{article.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-6 text-muted">{article.excerpt}</p>
        <Link className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-brand" href={`/noticias/${article.slug}`}>
          Saber mais
          <Icon className="h-4 w-4 transition group-hover:translate-x-1" name="arrow-right" />
        </Link>
      </div>
    </article>
  );
}
