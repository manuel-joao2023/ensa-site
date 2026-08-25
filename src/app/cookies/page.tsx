import type { Metadata } from "next";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Cookies",
  description: "Preferencias e politica de cookies ENSA.",
  alternates: { canonical: "/cookies" },
};

export default function CookiesPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Cookies" }]}
        description="Estrutura para preferências modernas de cookies. Nenhum analytics foi configurado nesta primeira versão."
        eyebrow="Privacidade"
        icon="shield"
        title="Cookies"
      />
      <Section className="bg-white">
        <div className="grid gap-4 md:grid-cols-3">
          {["Necessarios", "Preferencias", "Analitica"].map((item, index) => (
            <article className="rounded-md border border-border bg-surface-strong p-5" key={item}>
              <h2 className="text-xl font-bold text-ink">{item}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">
                {index === 0 ? "Essenciais para funcionamento da interface." : "Categoria preparada; depende de configuração oficial antes de ativação."}
              </p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
