"use client";

import { useMemo, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { agencies, agencyProvinces } from "@/data/agencies";

export function AgenciesDirectory() {
  const [province, setProvince] = useState("Todas");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase();
    return agencies.filter((agency) => {
      const matchesProvince = province === "Todas" || agency.province === province;
      const matchesQuery = [agency.name, agency.address, agency.municipality, agency.email].join(" ").toLowerCase().includes(normalized);
      return matchesProvince && matchesQuery;
    });
  }, [province, query]);

  return (
    <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
      <aside className="rounded-md border border-border bg-white p-5">
        <h2 className="text-lg font-bold text-ink">Filtros</h2>
        <label className="mt-5 block text-sm font-semibold text-ink" htmlFor="agency-province">
          Provincia
        </label>
        <select className="mt-2 min-h-12 w-full rounded-sm border border-border px-3" id="agency-province" onChange={(event) => setProvince(event.target.value)} value={province}>
          <option>Todas</option>
          {agencyProvinces.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
        <label className="mt-5 block text-sm font-semibold text-ink" htmlFor="agency-query">
          Pesquisa
        </label>
        <input
          className="mt-2 min-h-12 w-full rounded-sm border border-border px-3"
          id="agency-query"
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Nome, município, morada..."
          value={query}
        />
        <div className="mt-6 rounded-md bg-surface-strong p-4">
          <p className="text-sm font-semibold text-ink">Mapa</p>
          <p className="mt-2 text-sm leading-6 text-muted">Area preparada para mapa oficial ou provedor geocodificado.</p>
        </div>
      </aside>
      <section>
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm font-semibold text-muted">{filtered.length} resultados</p>
          <span className="rounded-sm bg-brand/10 px-3 py-2 text-sm font-semibold text-brand">Lista</span>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((agency) => (
            <article className="rounded-md border border-border bg-white p-5" key={agency.id}>
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-brand/10 text-brand">
                  <Icon className="h-5 w-5" name="map" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-brand-red">{agency.province}</p>
                  <h3 className="mt-1 text-lg font-bold text-ink">{agency.name}</h3>
                </div>
              </div>
              <dl className="mt-4 space-y-3 text-sm leading-6 text-muted">
                <div>
                  <dt className="font-semibold text-ink">Morada</dt>
                  <dd>{agency.address}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Telefone</dt>
                  <dd>{agency.phone}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Horário</dt>
                  <dd>{agency.hours}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-ink">Email</dt>
                  <dd>{agency.email}</dd>
                </div>
              </dl>
              <ButtonLink className="mt-5" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(agency.address)}`} size="sm" variant="outline">
                Como chegar
              </ButtonLink>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
