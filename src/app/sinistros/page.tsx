import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Participar Sinistro",
  description: "Experiencia ENSA para orientar participacao de sinistro, documentos e contacto oficial.",
  alternates: { canonical: "/sinistros" },
};

const steps = [
  {
    title: "O que aconteceu?",
    text: "Identifique o tipo de ocorrencia e o seguro relacionado.",
    icon: "help" as const,
  },
  {
    title: "Escolha o seguro",
    text: "Automóvel, saúde, vida, habitação, acidentes ou produto empresarial.",
    icon: "shield" as const,
  },
  {
    title: "Veja o que precisa",
    text: "Prepare apólice, data, descrição, contactos e documentos oficiais aplicáveis.",
    icon: "clipboard" as const,
  },
  {
    title: "Contacte a ENSA",
    text: "A submissao digital oficial deve ser integrada quando existir API validada.",
    icon: "phone" as const,
  },
];

export default function SinistrosPage() {
  return (
    <>
      <PageHero
        actions={[{ label: "Contactar ENSA", href: "/contactos" }, { label: "Encontrar agência", href: "/agencias", variant: "outline" }]}
        breadcrumb={[{ label: "Sinistros" }]}
        description="Uma experiencia desenhada para reduzir ansiedade: passos claros, documentos visiveis e contacto sempre proximo."
        eyebrow="Servico essencial"
        icon="life-buoy"
        title="Participar Sinistro"
      />
      <Section className="bg-white">
        <SectionHeader
          description="Não existe submissão oficial nesta fase. A interface está preparada para receber integração futura sem inventar backend."
          eyebrow="Passo a passo"
          title="Como iniciar o processo"
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <article className="rounded-md border border-border bg-surface p-5" key={step.title}>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-brand/10 text-brand">
                <Icon className="h-5 w-5" name={step.icon} />
              </span>
              <p className="mt-5 text-sm font-bold text-brand-red">0{index + 1}</p>
              <h2 className="mt-2 text-xl font-bold text-ink">{step.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{step.text}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-surface-strong">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <SectionHeader
            description="Para automóvel, o site oficial indica participação por escrito, com ramo, número de apólice, cobertura accionada, data, descrição sumária e documentos quando aplicável."
            eyebrow="Automovel"
            title="Documentos e dados importantes"
          />
          <div className="rounded-md border border-border bg-white p-5">
            <ul className="grid gap-3">
              {["Ramo, número de apólice e cobertura accionada", "Data do sinistro", "Descrição sumária do acidente", "Relatório técnico quando possível", "Comprovante ou participação à Polícia Nacional quando exista auto"].map((item) => (
                <li className="flex gap-3 text-sm leading-6 text-muted" key={item}>
                  <Icon className="mt-1 h-4 w-4 shrink-0 text-brand-green" name="check" />
                  {item}
                </li>
              ))}
            </ul>
            <ButtonLink className="mt-6" href="/contactos" variant="primary">
              Pedir apoio
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
