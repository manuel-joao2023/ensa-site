"use client";

import { useMemo, useState } from "react";
import { NewsCard } from "@/components/sections/news-card";
import { newsArticles } from "@/data/news";

const pageSize = 6;

export function NewsList() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todas");
  const [page, setPage] = useState(1);

  const categories = ["Todas", ...Array.from(new Set(newsArticles.map((article) => article.category)))];

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return newsArticles.filter((article) => {
      const matchesCategory = category === "Todas" || article.category === category;
      const matchesQuery = [article.title, article.excerpt, article.category].join(" ").toLowerCase().includes(normalized);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <div className="grid gap-4 rounded-md border border-border bg-white p-4 md:grid-cols-[1fr_240px]">
        <div>
          <label className="sr-only" htmlFor="news-query">
            Pesquisar noticias
          </label>
          <input
            className="min-h-12 w-full rounded-sm border border-border px-3"
            id="news-query"
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(1);
            }}
            placeholder="Pesquisar noticias..."
            value={query}
          />
        </div>
        <div>
          <label className="sr-only" htmlFor="news-category">
            Categoria
          </label>
          <select
            className="min-h-12 w-full rounded-sm border border-border px-3"
            id="news-category"
            onChange={(event) => {
              setCategory(event.target.value);
              setPage(1);
            }}
            value={category}
          >
            {categories.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-8 grid gap-4 lg:grid-cols-3">
        {visible.map((article) => (
          <NewsCard article={article} key={article.slug} />
        ))}
      </div>
      <div className="mt-8 flex items-center justify-between">
        <p className="text-sm text-muted">
          Página {page} de {pages}
        </p>
        <div className="flex gap-2">
          <button
            className="min-h-10 rounded-sm border border-border px-3 text-sm font-semibold disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            type="button"
          >
            Anterior
          </button>
          <button
            className="min-h-10 rounded-sm border border-border px-3 text-sm font-semibold disabled:opacity-50"
            disabled={page === pages}
            onClick={() => setPage((value) => Math.min(pages, value + 1))}
            type="button"
          >
            Seguinte
          </button>
        </div>
      </div>
    </div>
  );
}
