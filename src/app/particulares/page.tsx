import type { Metadata } from "next";
import { ProductGrid } from "@/components/insurance/product-grid";
import { PageHero } from "@/components/ui/page-hero";
import { Section } from "@/components/ui/container";
import { individualProducts } from "@/data/insurance";

export const metadata: Metadata = {
  title: "Seguros para Particulares",
  description: "Seguros ENSA para saúde, automóvel, vida, habitação, viagem, acidentes e fundos de pensões.",
  alternates: { canonical: "/particulares" },
};

export default function ParticularesPage() {
  return (
    <>
      <PageHero
        actions={[{ label: "Encontrar seguro", href: "/#encontrar-seguro" }, { label: "Falar com a ENSA", href: "/contactos", variant: "outline" }]}
        breadcrumb={[{ label: "Particulares" }]}
        description="Uma área organizada por momentos de vida, com produtos oficiais da carteira ENSA e caminhos claros para informação, agência ou contacto."
        eyebrow="Particulares"
        icon="users"
        title="Proteção para cada momento da sua vida"
      />
      <Section>
        <ProductGrid products={individualProducts} />
      </Section>
    </>
  );
}
