import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { FaqJsonLd } from "@/components/seo/json-ld";
import { getProductBySlug, insuranceProducts } from "@/data/insurance";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return insuranceProducts.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {};
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: { canonical: `/seguros/${product.slug}` },
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      url: `/seguros/${product.slug}`,
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      <FaqJsonLd items={product.faqs} />
      <PageHero
        actions={[
          { label: "Pedir informacao", href: "/contactos" },
          { label: "Encontrar agência", href: "/agencias", variant: "outline" },
        ]}
        breadcrumb={[{ label: product.audience === "individual" ? "Particulares" : "Empresas", href: product.audience === "individual" ? "/particulares" : "/empresas" }, { label: product.name }]}
        description={product.description}
        eyebrow={product.category}
        icon={product.icon}
        title={product.name}
      />
      <Section className="bg-white">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">Principais vantagens</p>
            <h2 className="mt-3 text-3xl font-bold text-ink">O que este seguro ajuda a resolver</h2>
            <p className="mt-4 text-base leading-7 text-muted">{product.forWhom}</p>
          </div>
          <div className="grid gap-3">
            {product.benefits.map((benefit) => (
              <div className="flex gap-3 rounded-md border border-border bg-surface-strong p-4" key={benefit}>
                <Icon className="mt-1 h-5 w-5 shrink-0 text-brand-green" name="check" />
                <p className="text-sm leading-6 text-ink">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      <Section className="bg-surface-strong">
        <div className="grid gap-6 lg:grid-cols-3">
          <InfoBlock title="O que esta coberto" items={product.coverages} />
          <InfoBlock title="Como funciona" items={product.howItWorks} />
          <InfoBlock title="Documentacao necessaria" items={product.documents} />
        </div>
      </Section>
      <Section className="bg-white">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">FAQ</p>
            <h2 className="mt-3 text-3xl font-bold text-ink">Perguntas frequentes</h2>
            <p className="mt-4 text-base leading-7 text-muted">A informacao contratual final deve ser validada com documentos oficiais da ENSA.</p>
          </div>
          <Accordion items={product.faqs} />
        </div>
      </Section>
      <section className="bg-brand py-14 text-white">
        <div className="container-shell grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="text-3xl font-bold">Quer falar com a ENSA sobre este produto?</h2>
            <p className="mt-3 text-white/75">Use contactos oficiais ou encontre uma agência próxima.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contactos" variant="secondary">
              Falar com a ENSA
            </ButtonLink>
            <ButtonLink className="border-white/25 bg-white/10 text-white hover:bg-white/20" href="/agencias" variant="outline">
              Encontrar Agência
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}

function InfoBlock({ title, items }: { title: string; items: string[] }) {
  return (
    <article className="rounded-md border border-border bg-white p-5">
      <h2 className="text-xl font-bold text-ink">{title}</h2>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
            <Icon className="mt-1 h-4 w-4 shrink-0 text-brand" name="check" />
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
