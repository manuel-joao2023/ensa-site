import { ProductCard } from "@/components/insurance/product-card";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { businessProducts, individualProducts } from "@/data/insurance";

export function IndividualProductsSection() {
  const featured = individualProducts.filter((product) =>
    ["seguro-saude", "seguro-automovel", "seguro-vida", "multi-risco-habitacao", "assistencia-viagem", "acidentes-pessoais"].includes(product.slug),
  );

  return (
    <Section className="bg-white">
      <div className="mb-8 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <SectionHeader
          description="Produtos organizados por momentos de vida, para evitar listas longas e facilitar a decisão."
          eyebrow="Particulares"
          title="Proteção para cada momento da sua vida"
        />
        <ButtonLink href="/particulares" variant="outline">
          Ver todos
          <Icon className="h-4 w-4" name="arrow-right" />
        </ButtonLink>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {featured.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </Section>
  );
}

export function BusinessProductsSection() {
  const groups = [
    {
      title: "Pessoas",
      description: "Saude, Vida Grupo, Acidentes de Trabalho e Acidentes Pessoais.",
      icon: "users" as const,
    },
    {
      title: "Mobilidade",
      description: "Frotas, aviacao, tripulacoes e riscos de deslocacao empresarial.",
      icon: "car" as const,
    },
    {
      title: "Patrimonio e Engenharia",
      description: "Incendio, maquinas, equipamentos, construcao, montagem e roubo.",
      icon: "building" as const,
    },
    {
      title: "Responsabilidade",
      description: "Responsabilidade civil, transportadores, eventos e empresas.",
      icon: "shield" as const,
    },
  ];

  return (
    <Section className="bg-ink text-white">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">Empresas</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">Proteção para fazer o seu negócio avançar</h2>
          <p className="mt-5 text-lg leading-8 text-white/75">
            A carteira empresarial foi reorganizada por necessidade: pessoas, mobilidade, património, engenharia e responsabilidade.
          </p>
          <ButtonLink className="mt-8" href="/empresas" variant="secondary">
            Explorar empresas
            <Icon className="h-4 w-4" name="arrow-right" />
          </ButtonLink>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {groups.map((group) => (
            <div className="rounded-md border border-white/10 bg-white/10 p-5" key={group.title}>
              <Icon className="h-8 w-8 text-brand-gold" name={group.icon} />
              <h3 className="mt-4 text-xl font-bold">{group.title}</h3>
              <p className="mt-3 text-sm leading-6 text-white/70">{group.description}</p>
            </div>
          ))}
        </div>
      </div>
      <p className="mt-8 text-sm text-white/60">{businessProducts.length} produtos empresariais oficiais organizados nesta primeira versão.</p>
    </Section>
  );
}
