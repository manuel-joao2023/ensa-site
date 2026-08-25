import type { Metadata } from "next";
import { AutoSimulator } from "@/components/forms/auto-simulator";
import { PolicyStatusForm } from "@/components/forms/policy-status-form";
import { DigitalSection } from "@/components/home/digital-section";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeader } from "@/components/ui/section-header";

export const metadata: Metadata = {
  title: "Serviços Digitais",
  description: "ENSA Digital, estado da apólice, portal de reembolso, prova de vida e simulador preparado para integração oficial.",
  alternates: { canonical: "/servicos" },
};

export default function ServicosPage() {
  return (
    <>
      <PageHero
        actions={[{ label: "ENSA Digital", href: "#ensa-digital" }, { label: "Estado da apólice", href: "#estado-apolice", variant: "outline" }]}
        breadcrumb={[{ label: "Serviços" }]}
        description="Canais digitais existentes e interfaces preparadas para integração com sistemas oficiais da ENSA."
        eyebrow="Serviços"
        icon="clipboard"
        title="ENSA Digital"
      />
      <DigitalSection />
      <Section className="bg-white" id="estado-apolice">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            description="Campos preservados do formulário atual: nome, e-mail, telefone, documento de identificação, número da apólice e observações."
            eyebrow="Apólice"
            title="Conheça o estado da sua apólice"
          />
          <PolicyStatusForm />
        </div>
      </Section>
      <Section className="bg-surface-strong" id="simulador">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <SectionHeader
            description="Wizard visual para Seguro Automovel. Nao calcula premio porque nao existe API oficial configurada nesta fase."
            eyebrow="Simulador"
            title="Simule o seu seguro"
          />
          <AutoSimulator />
        </div>
      </Section>
      <Section className="bg-white" id="area-cliente">
        <div className="rounded-md border border-border bg-ink p-6 text-white md:p-8">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">Area do Cliente</p>
              <h2 className="mt-3 text-3xl font-bold">Acesso preparado para portal oficial</h2>
              <p className="mt-3 text-white/70">Sem autenticacao local criada. A ligacao deve apontar para URL oficial da ENSA quando confirmada.</p>
            </div>
            <ButtonLink href="/contactos" variant="secondary">
              Solicitar apoio
              <Icon className="h-4 w-4" name="arrow-right" />
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
