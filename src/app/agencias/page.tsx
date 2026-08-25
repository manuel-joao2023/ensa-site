import type { Metadata } from "next";
import { AgenciesDirectory } from "@/components/directory/agencies-directory";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Agências",
  description: "Encontre agências ENSA por província, município, nome, morada e contacto.",
  alternates: { canonical: "/agencias" },
};

export default function AgenciasPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Agências" }]}
        description="Localize pontos de atendimento ENSA com filtros simples e estrutura pronta para mapa oficial."
        eyebrow="Onde estamos"
        icon="map"
        title="Encontre uma Agência ENSA"
      />
      <Section>
        <AgenciesDirectory />
      </Section>
    </>
  );
}
