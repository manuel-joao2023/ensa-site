import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SectionHeader } from "@/components/ui/section-header";
import { digitalServices } from "@/data/services";

export function DigitalSection() {
  return (
    <Section className="bg-surface-strong" id="ensa-digital">
      <SectionHeader
        align="center"
        description="Serviços digitais existentes organizados numa experiência mais clara, com links oficiais quando disponíveis."
        eyebrow="ENSA Digital"
        title="A ENSA mais perto, no telemovel e na web"
      />
      <div className="mt-10 grid gap-4 lg:grid-cols-3">
        {digitalServices.map((service) => (
          <article className="overflow-hidden rounded-md border border-border bg-white" key={service.id}>
            <div className="relative aspect-[16/10] bg-surface-strong">
              <Image alt="" className="object-cover" fill sizes="(min-width: 1024px) 33vw, 100vw" src={service.image} />
            </div>
            <div className="p-5">
              <h3 className="text-xl font-bold text-ink">{service.title}</h3>
              <p className="mt-3 text-sm leading-6 text-muted">{service.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {service.links.map((link) => (
                  <ButtonLink href={link.href} key={link.href} size="sm" variant="outline">
                    {link.label}
                    {link.external ? <Icon className="h-4 w-4" name="arrow-right" /> : null}
                  </ButtonLink>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
