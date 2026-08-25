import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function FinalCta() {
  return (
    <section className="bg-brand py-16 text-white">
      <Container>
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">Proximo passo</p>
            <h2 className="mt-3 text-3xl font-bold md:text-4xl">Precisa de ajuda para escolher ou participar um sinistro?</h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-white/75">A navegação principal deixa seguros, agências, prestadores, contactos e sinistros sempre ao alcance.</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contactos" variant="secondary">
              Falar com a ENSA
            </ButtonLink>
            <ButtonLink className="border-white/25 bg-white/10 text-white hover:bg-white/20" href="/sinistros" variant="outline">
              Participar Sinistro
              <Icon className="h-4 w-4" name="arrow-right" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
