import type { Metadata } from "next";
import { ContactForm } from "@/components/forms/contact-form";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Contactos",
  description: "Contactos oficiais ENSA: sede, call center, reclamacoes, provedor do cliente e apoio ao investidor.",
  alternates: { canonical: "/contactos" },
};

const channels = [
  { title: "Atendimento geral", text: siteConfig.email, detail: siteConfig.phone, icon: "phone" as const },
  { title: "Reclamacoes", text: siteConfig.complaintsEmail, detail: siteConfig.phone, icon: "mail" as const, id: "reclamacoes" },
  { title: "Provedor do Cliente", text: siteConfig.ombudsmanEmail, detail: "(+244) 923 412 011", icon: "users" as const },
  { title: "Apoio ao Investidor", text: siteConfig.investorEmail, detail: "Investor Relations", icon: "chart" as const, id: "investidores" },
];

export default function ContactosPage() {
  return (
    <>
      <PageHero
        breadcrumb={[{ label: "Contactos" }]}
        description="Canais institucionais separados por finalidade para reduzir friccao e encaminhar melhor cada pedido."
        eyebrow="Contacte a ENSA"
        icon="phone"
        title="Estamos prontos para ajudar"
      />
      <Section className="bg-white">
        <SectionHeader description={siteConfig.address} eyebrow="Sede" title="Loanda Towers, Luanda" />
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {channels.map((channel) => (
            <article className="rounded-md border border-border bg-surface-strong p-5" id={channel.id} key={channel.title}>
              <Icon className="h-7 w-7 text-brand" name={channel.icon} />
              <h2 className="mt-4 text-xl font-bold text-ink">{channel.title}</h2>
              <p className="mt-3 text-sm leading-6 text-muted">{channel.text}</p>
              <p className="mt-1 text-sm font-semibold text-ink">{channel.detail}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section className="bg-surface-strong">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            description="Formulario com validacao client-side. A submissao real fica pendente de endpoint oficial, sem simular envio."
            eyebrow="Mensagem"
            title="Envie o seu pedido"
          />
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
