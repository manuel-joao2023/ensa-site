import type { Metadata } from "next";
import { ProvidersDirectory } from "@/components/directory/providers-directory";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Rede de Prestadores",
  description: "Pesquisa moderna da rede de prestadores ENSA por província, tipo, nome e especialidade.",
  alternates: { canonical: "/rede-prestadores" },
};

export default function RedePrestadoresPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Rede de Prestadores" }]}
        description="Especialmente importante para clientes de saúde: filtros por província, município, tipo de prestador, especialidade e nome."
        eyebrow="Saúde"
        icon="stethoscope"
        title="Rede de Prestadores"
      />
      <Section>
        <ProvidersDirectory />
      </Section>
    </>
  );
}
