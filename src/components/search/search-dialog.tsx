"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { searchIndex } from "@/data/search";

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function SearchDialog({ tone = "dark" }: { tone?: "light" | "dark" }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const normalized = normalize(query.trim());

    if (!normalized) {
      return searchIndex.slice(0, 8);
    }

    return searchIndex
      .filter((item) => {
        const haystack = normalize([item.title, item.description, item.group, ...item.keywords].join(" "));
        return haystack.includes(normalized);
      })
      .slice(0, 12);
  }, [query]);

  const grouped = results.reduce<Record<string, typeof results>>((acc, item) => {
    acc[item.group] = [...(acc[item.group] ?? []), item];
    return acc;
  }, {});

  return (
    <>
      <Button
        aria-label="Pesquisar no site"
        className={tone === "light" ? "text-white hover:bg-white/10" : ""}
        onClick={() => setOpen(true)}
        size="sm"
        type="button"
        variant="ghost"
      >
        <Icon className="h-4 w-4" name="search" />
        <span className="hidden 2xl:inline">Pesquisar</span>
      </Button>
      {open ? (
        <div aria-modal="true" className="fixed inset-0 z-[80] bg-ink/70 p-3 backdrop-blur-sm" role="dialog">
          <div className="mx-auto mt-20 flex max-h-[82vh] w-full max-w-3xl flex-col overflow-hidden rounded-md bg-white shadow-[var(--shadow-soft)]">
            <div className="flex items-center gap-3 border-b border-border p-4">
              <Icon className="h-5 w-5 text-brand" name="search" />
              <input
                autoFocus
                className="min-h-12 flex-1 border-0 bg-transparent text-lg text-ink outline-none placeholder:text-muted"
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Pesquisar automóvel, saúde, reembolso, relatório..."
                value={query}
              />
              <button
                aria-label="Fechar pesquisa"
                className="inline-flex h-10 w-10 items-center justify-center rounded-sm text-muted hover:bg-surface-strong hover:text-ink"
                onClick={() => setOpen(false)}
                type="button"
              >
                <Icon className="h-5 w-5" name="x" />
              </button>
            </div>
            <div className="overflow-y-auto p-4">
              {results.length === 0 ? (
                <div className="rounded-md border border-dashed border-border p-8 text-center">
                  <p className="font-semibold text-ink">Nenhum resultado encontrado.</p>
                  <p className="mt-2 text-sm text-muted">Tente pesquisar por seguro, sinistro, agência ou reembolso.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {Object.entries(grouped).map(([group, items]) => (
                    <section key={group}>
                      <h2 className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{group}</h2>
                      <div className="grid gap-2">
                        {items.map((item) => (
                          <Link
                            className="rounded-sm border border-border p-4 transition hover:border-brand hover:bg-brand/5"
                            href={item.href}
                            key={`${item.group}-${item.href}-${item.title}`}
                            onClick={() => setOpen(false)}
                          >
                            <span className="font-semibold text-ink">{item.title}</span>
                            <span className="mt-1 block text-sm leading-6 text-muted">{item.description}</span>
                          </Link>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
