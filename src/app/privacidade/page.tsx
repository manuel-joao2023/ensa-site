import type { Metadata } from "next";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Privacidade",
  description: "Estrutura para politica de privacidade ENSA.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Privacidade" }]}
        description="Página preparada para migrar a política oficial da ENSA sem inserir texto legal inventado."
        eyebrow="Legal"
        icon="shield"
        title="Politica de Privacidade"
      />
      <Section className="bg-white">
        <div className="mx-auto max-w-3xl rounded-md border border-border bg-surface-strong p-6">
          <h2 className="text-2xl font-bold text-ink">Conteúdo oficial pendente</h2>
          <p className="mt-4 text-base leading-7 text-muted">
            O site oficial referencia a Política de Privacidade. A versão final deve migrar o texto jurídico validado pela ENSA.
          </p>
        </div>
      </Section>
    </>
  );
}
