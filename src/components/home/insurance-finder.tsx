"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { finderOptions } from "@/data/insurance";

export function InsuranceFinder() {
  const [selected, setSelected] = useState(finderOptions[0]);

  return (
    <section id="encontrar-seguro" className="bg-surface-strong py-16">
      <div className="container-shell">
        <div className="grid gap-8 rounded-md border border-border bg-white p-5 shadow-[var(--shadow-soft)] md:p-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">Assistente</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-ink md:text-4xl">Encontre o seguro ideal para si</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Uma experiência simples, baseada em dados locais, preparada para futura recomendação via API ou CMS.
            </p>
          </div>
          <div>
            <p className="mb-4 font-semibold text-ink">O que pretende proteger?</p>
            <div className="grid gap-3 sm:grid-cols-2">
              {finderOptions.map((option) => (
                <button
                  className={`flex min-h-14 items-center gap-3 rounded-sm border px-4 text-left font-semibold transition ${
                    selected.label === option.label
                      ? "border-brand bg-brand text-white"
                      : "border-border bg-white text-ink hover:border-brand"
                  }`}
                  key={option.label}
                  onClick={() => setSelected(option)}
                  type="button"
                >
                  <Icon className="h-5 w-5 shrink-0" name={option.icon} />
                  {option.label}
                </button>
              ))}
            </div>
            <div className="mt-5 rounded-md bg-ink p-5 text-white">
              <p className="text-sm text-white/70">Sugestão relacionada</p>
              <Link className="mt-2 inline-flex items-center gap-2 text-lg font-bold" href={selected.href}>
                {selected.label}
                <Icon className="h-5 w-5" name="arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
