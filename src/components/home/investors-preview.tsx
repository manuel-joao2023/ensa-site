import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { investorHighlights } from "@/data/investors";

export function InvestorsPreview() {
  return (
    <Section className="bg-[linear-gradient(180deg,#ffffff,#eef4fa)]">
      <div className="rounded-md border border-border bg-white p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">Sociedade Aberta</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-ink md:text-5xl">Relação com investidores com leitura clara e institucional</h2>
            <p className="mt-5 text-lg leading-8 text-muted">
              Governo societário, informação ao accionista, relatórios, indicadores e comunicados reunidos numa área de Investor Relations.
            </p>
            <ButtonLink className="mt-8" href="/investidores" variant="dark">
              Abrir investidores
              <Icon className="h-4 w-4" name="arrow-right" />
            </ButtonLink>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {investorHighlights.map((highlight) => (
              <div className="rounded-md bg-surface-strong p-5" key={highlight.label}>
                <p className="text-2xl font-bold text-brand">{highlight.value}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{highlight.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
