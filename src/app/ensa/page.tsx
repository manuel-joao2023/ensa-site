import type { Metadata } from "next";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { institutionalStats, institutionalTimeline, institutionalValues } from "@/data/institutional";

export const metadata: Metadata = {
  title: "A ENSA",
  description: "Historia, missao, visao, valores e presenca institucional da ENSA - Seguros de Angola.",
  alternates: { canonical: "/ensa" },
};

export default function EnsaPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "A ENSA" }]}
        description="A estrela que protege: historia, missao, visao, valores, qualidade, responsabilidade social, capital humano e arte."
        eyebrow="Institucional"
        icon="shield"
        title="A ENSA"
      />
      <Section className="bg-white" id="quem-somos">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            description="A ENSA - Seguros de Angola, S.A., Sociedade Aberta tem sede nas Loanda Towers, Luanda, e iniciou actividade em abril de 1978."
            eyebrow="Quem somos"
            title="Uma seguradora angolana com presenca nacional"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            {institutionalStats.map((stat) => (
              <div className="rounded-md border border-border bg-surface-strong p-5" key={stat.label}>
                <p className="text-2xl font-bold text-brand">{stat.value}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-surface-strong" id="historia">
        <SectionHeader
          description="Timeline compacta para substituir paredes de texto por marcos verificaveis."
          eyebrow="Historia"
          title="Marcos da ENSA"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {institutionalTimeline.map((item) => (
            <article className="rounded-md border border-border bg-white p-5" key={item.year}>
              <p className="text-3xl font-bold text-brand">{item.year}</p>
              <p className="mt-3 text-sm leading-6 text-muted">{item.text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-white" id="missao-valores">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">Visao e Missao</p>
            <h2 className="mt-3 text-3xl font-bold text-ink">Ser a primeira escolha do mercado</h2>
            <p className="mt-4 text-base leading-7 text-muted">
              Apoiar os clientes com solucoes de protecao de risco, promovendo o valor da vida individual e empresarial, rentabilizando valor para accionistas, com responsabilidade social.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {institutionalValues.map((value) => (
              <div className="flex items-center gap-3 rounded-md border border-border bg-surface-strong p-4" key={value}>
                <Icon className="h-5 w-5 text-brand-green" name="badge-check" />
                <span className="font-semibold text-ink">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-ink text-white" id="responsabilidade-social">
        <div className="grid gap-6 md:grid-cols-3">
          {["Responsabilidade Social", "Capital Humano", "ENSA Arte"].map((item) => (
            <article className="rounded-md border border-white/10 bg-white/10 p-5" key={item}>
              <h2 className="text-xl font-bold">{item}</h2>
              <p className="mt-3 text-sm leading-6 text-white/70">Area preservada da navegacao institucional e preparada para conteudo editorial/CMS.</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
