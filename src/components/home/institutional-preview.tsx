import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { institutionalStats } from "@/data/institutional";

export function InstitutionalPreview() {
  return (
    <Section className="bg-white">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">A ENSA</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-ink md:text-5xl">A estrela que protege acompanha Angola desde 1978</h2>
          <p className="mt-5 text-lg leading-8 text-muted">
            A nova página institucional transforma história, missão, valores, qualidade e responsabilidade social em narrativa clara e navegável.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {institutionalStats.map((stat) => (
              <div className="rounded-md border border-border bg-surface-strong p-4" key={stat.label}>
                <p className="text-2xl font-bold text-brand">{stat.value}</p>
                <p className="mt-1 text-sm text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
          <ButtonLink className="mt-8" href="/ensa" variant="primary">
            Conhecer a ENSA
            <Icon className="h-4 w-4" name="arrow-right" />
          </ButtonLink>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-md">
          <Image alt="Campanha institucional ENSA sobre futuro e protecao" className="object-cover" fill sizes="(min-width: 1024px) 40vw, 100vw" src="/ensa/home-feature.jpg" />
        </div>
      </div>
    </Section>
  );
}
