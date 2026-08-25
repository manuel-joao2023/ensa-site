import type { Metadata } from "next";
import { ProductGrid } from "@/components/insurance/product-grid";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { businessProducts } from "@/data/insurance";

export const metadata: Metadata = {
  title: "Seguros para Empresas",
  description: "Solucoes ENSA para colaboradores, atividade, patrimonio, engenharia, mobilidade e responsabilidade civil.",
  alternates: { canonical: "/empresas" },
};

export default function EmpresasPage() {
  return (
    <>
      <PageHero
        actions={[{ label: "Ver produtos", href: "#produtos" }, { label: "Contactar equipa", href: "/contactos", variant: "outline" }]}
        breadcrumb={[{ label: "Empresas" }]}
        description="Proteção empresarial organizada por risco e por necessidade: pessoas, mobilidade, património, engenharia, responsabilidade e setores especializados."
        eyebrow="Empresas"
        icon="briefcase"
        title="Proteção para fazer o seu negócio avançar"
      />
      <Section className="bg-white" id="produtos">
        <SectionHeader
          description="A carteira empresarial oficial da ENSA foi reorganizada para leitura rapida e escalavel para CMS."
          eyebrow="Carteira empresarial"
          title="Solucoes por necessidade"
        />
        <div className="mt-10">
          <ProductGrid products={businessProducts} />
        </div>
      </Section>
    </>
  );
}
