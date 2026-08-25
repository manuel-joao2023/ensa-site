import type { Metadata } from "next";
import { Accordion } from "@/components/ui/accordion";
import { Section } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { faqCategories } from "@/data/faq";

const allFaqs = faqCategories.flatMap((category) => category.questions);

export const metadata: Metadata = {
  title: "Ajuda e Perguntas Frequentes",
  description: "FAQ ENSA para seguros, apólices, pagamentos, sinistros, saúde, automóvel, reembolsos e documentos.",
  alternates: { canonical: "/ajuda" },
};

export default function AjudaPage() {
  return (
    <>
      <FaqJsonLd items={allFaqs} />
      <PageHero
        breadcrumb={[{ label: "Ajuda" }]}
        description="Perguntas frequentes organizadas por necessidade, com accordion acessivel e conteudo preparado para CMS."
        eyebrow="Ajuda"
        icon="help"
        title="Como podemos ajudar?"
      />
      <Section className="bg-white">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <aside className="rounded-md border border-border bg-surface-strong p-5">
            <h2 className="font-bold text-ink">Categorias</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              {faqCategories.map((category) => (
                <li key={category.title}>
                  <a className="hover:text-brand" href={`#${category.title.toLowerCase().replaceAll(" ", "-")}`}>
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
          <div className="space-y-8">
            {faqCategories.map((category) => (
              <section id={category.title.toLowerCase().replaceAll(" ", "-")} key={category.title}>
                <h2 className="mb-4 text-2xl font-bold text-ink">{category.title}</h2>
                <Accordion items={category.questions} />
              </section>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
