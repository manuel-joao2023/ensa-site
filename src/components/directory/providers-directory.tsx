"use client";

import { useMemo, useState } from "react";
import { Icon } from "@/components/ui/icon";
import { providerProvinces, providers, providerTypes } from "@/data/providers";

export function ProvidersDirectory() {
  const [province, setProvince] = useState("Todas");
  const [type, setType] = useState("Todos");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return providers.filter((provider) => {
      const matchesProvince = province === "Todas" || provider.province === province;
      const matchesType = type === "Todos" || provider.type === type;
      const matchesQuery = [provider.name, provider.address, provider.municipality, provider.specialties.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(normalized);
      return matchesProvince && matchesType && matchesQuery;
    });
  }, [province, query, type]);

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="rounded-md border border-border bg-white p-5">
        <h2 className="text-lg font-bold text-ink">Filtros</h2>
        <label className="mt-5 block text-sm font-semibold text-ink" htmlFor="provider-province">
          Provincia
        </label>
        <select className="mt-2 min-h-12 w-full rounded-sm border border-border px-3" id="provider-province" onChange={(event) => setProvince(event.target.value)} value={province}>
          <option>Todas</option>
          {providerProvinces.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <label className="mt-5 block text-sm font-semibold text-ink" htmlFor="provider-type">
          Tipo
        </label>
        <select className="mt-2 min-h-12 w-full rounded-sm border border-border px-3" id="provider-type" onChange={(event) => setType(event.target.value)} value={type}>
          <option>Todos</option>
          {providerTypes.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <label className="mt-5 block text-sm font-semibold text-ink" htmlFor="provider-query">
          Pesquisa
        </label>
        <input
          className="mt-2 min-h-12 w-full rounded-sm border border-border px-3"
          id="provider-query"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nome, especialidade, município..."
          value={query}
        />
      </aside>
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-muted">{filtered.length} resultados</p>
          <span className="rounded-sm bg-brand-green/10 px-3 py-2 text-sm font-semibold text-brand-green">Saude</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((provider) => (
            <article className="rounded-md border border-border bg-white p-5" key={provider.id}>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-brand-green/10 text-brand-green">
                  <Icon className="h-5 w-5" name="stethoscope" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-red">{provider.type}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{provider.name}</h3>
                </div>
              </div>
              <dl className="mt-4 space-y-3 text-sm leading-6 text-muted">
                <div>
                  <dt className="font-semibold text-ink">Localizacao</dt>
                  <dd>
                    {provider.province}, {provider.municipality}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Morada</dt>
                  <dd>{provider.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Contacto</dt>
                  <dd>{provider.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Especialidades</dt>
                  <dd>{provider.specialties.join(", ")}</dd>
                </div>
              </dl>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
