import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import type { IconName } from "@/types/content";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  icon?: IconName;
  actions?: Array<{ label: string; href: string; variant?: "primary" | "secondary" | "outline" }>;
  breadcrumb?: Array<{ label: string; href?: string }>;
}

export function PageHero({ eyebrow, title, description, icon = "shield", actions, breadcrumb }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ink pt-32 text-white">
      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(0,73,135,0.95),rgba(11,28,51,0.94)_54%,rgba(227,50,43,0.34))]" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-[linear-gradient(90deg,var(--brand-red),var(--brand-gold),var(--brand-cyan))]" />
      <Container className="relative pb-16 pt-8 md:pb-20">
        {breadcrumb ? (
          <div className="mb-8 text-white/75">
            <Breadcrumb items={breadcrumb} tone="light" />
          </div>
        ) : null}
        <div className="grid gap-8 md:grid-cols-[1fr_260px] md:items-end">
          <div className="max-w-3xl">
            {eyebrow ? <p className="mb-3 text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">{eyebrow}</p> : null}
            <h1 className="text-4xl font-bold leading-tight md:text-6xl">{title}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/80">{description}</p>
            {actions ? (
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {actions.map((action) => (
                  <ButtonLink
                    className={action.variant === "outline" ? "border-white/25 bg-white/10 text-white hover:bg-white/20" : undefined}
                    href={action.href}
                    key={action.href}
                    variant={action.variant ?? "secondary"}
                  >
                    {action.label}
                    <Icon className="h-4 w-4" name="arrow-right" />
                  </ButtonLink>
                ))}
              </div>
            ) : null}
          </div>
          <div className="hidden justify-self-end rounded-md border border-white/15 bg-white/10 p-6 backdrop-blur md:block">
            <Icon className="h-14 w-14 text-brand-gold" name={icon} />
            <p className="mt-4 text-sm leading-6 text-white/75">Informação organizada para decisão rápida, contacto claro e futura integração com sistemas ENSA.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
