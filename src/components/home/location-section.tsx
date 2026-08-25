import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { agencies } from "@/data/agencies";
import { providers } from "@/data/providers";

export function LocationSection() {
  return (
    <Section className="bg-white">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
        <SectionHeader
          description="Pesquisa por província, município e nome, preparada para mapa ou API georreferenciada quando existir configuração oficial."
          eyebrow="Onde estamos"
          title="Encontre a ENSA em Angola"
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-md border border-border bg-surface-strong p-6">
            <Icon className="h-8 w-8 text-brand" name="map" />
            <h3 className="mt-4 text-2xl font-bold text-ink">Agências</h3>
          <p className="mt-3 text-sm leading-6 text-muted">{agencies.length} pontos oficiais migrados para pesquisa local.</p>
            <ButtonLink className="mt-5" href="/agencias" variant="outline">
              Encontrar agência
            </ButtonLink>
          </div>
          <div className="rounded-md border border-border bg-surface-strong p-6">
            <Icon className="h-8 w-8 text-brand-green" name="stethoscope" />
            <h3 className="mt-4 text-2xl font-bold text-ink">Prestadores</h3>
            <p className="mt-3 text-sm leading-6 text-muted">{providers.length} prestadores de amostra oficial estruturados para filtro.</p>
            <ButtonLink className="mt-5" href="/rede-prestadores" variant="outline">
              Ver rede
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
