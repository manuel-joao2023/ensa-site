import type { Metadata } from "next";
import { DocumentCard } from "@/components/sections/document-card";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { investorDocuments, investorHighlights, investorPillars } from "@/data/investors";

export const metadata: Metadata = {
  title: "Relação com Investidores",
  description: "Area ENSA para governo societario, informacao financeira, accionistas, comunicados e documentos.",
  alternates: { canonical: "/investidores" },
};

export default function InvestidoresPage() {
  return (
    <>
      <PageHero
        actions={[{ label: "Informação financeira", href: "#informacao-financeira" }, { label: "Apoio ao investidor", href: "/contactos#investidores", variant: "outline" }]}
        breadcrumb={[{ label: "Investidores" }]}
        description="Uma area de Investor Relations para uma Sociedade Aberta: organizada, transparente e pronta para documentos oficiais."
        eyebrow="Sociedade Aberta"
        icon="chart"
        title="Relação com Investidores"
      />
      <Section className="bg-white" id="indicadores">
        <div className="grid gap-4 md:grid-cols-4">
          {investorHighlights.map((highlight) => (
            <article className="rounded-md border border-border bg-surface-strong p-5" key={highlight.label}>
              <p className="text-2xl font-bold text-brand">{highlight.value}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{highlight.label}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-surface-strong" id="governo-societario">
        <SectionHeader
          description="Blocos espelhados na arquitetura oficial: governo societario, accionistas, informacao financeira e comunicados."
          eyebrow="Arquitetura"
          title="Informação para accionistas e mercado"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {investorPillars.map((pillar) => (
            <article className="rounded-md border border-border bg-white p-5" key={pillar.title}>
              <h2 className="text-xl font-bold text-ink">{pillar.title}</h2>
              <ul className="mt-4 grid gap-3">
                {pillar.items.map((item) => (
                  <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                    <Icon className="mt-1 h-4 w-4 shrink-0 text-brand" name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-white" id="informacao-financeira">
        <SectionHeader
          description="Listagem elegante dos documentos identificados no site oficial. PDFs sem URL direta ficam marcados como pendentes de migracao."
          eyebrow="Documentos"
          title="Relatorios, comunicados e informacao financeira"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {investorDocuments.map((document) => (
            <DocumentCard document={document} key={`${document.year}-${document.title}`} />
          ))}
        </div>
      </Section>
    </>
  );
}
