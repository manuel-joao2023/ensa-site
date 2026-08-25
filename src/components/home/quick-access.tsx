import Link from "next/link";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { quickAccess } from "@/data/insurance";

export function QuickAccess() {
  return (
    <Section className="bg-white">
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
        <SectionHeader
          description="Atalhos desenhados para responder rapidamente à pergunta principal: o que pretende proteger hoje?"
          eyebrow="Acesso rápido"
          title="O que pretende proteger?"
        />
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {quickAccess.map((item) => (
            <Link
              className="group rounded-md border border-border bg-surface p-4 transition hover:-translate-y-1 hover:border-brand hover:shadow-[var(--shadow-soft)]"
              href={item.href}
              key={item.title}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-sm bg-brand/10 text-brand">
                <Icon className="h-5 w-5" name={item.icon} />
              </span>
              <h3 className="mt-4 font-bold text-ink">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand">
                Conhecer seguro
                <Icon className="h-4 w-4 transition group-hover:translate-x-1" name="arrow-right" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
