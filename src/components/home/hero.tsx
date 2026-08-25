import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";

export function HomeHero() {
  return (
    <section className="relative min-h-[620px] overflow-hidden bg-ink pt-24 text-white md:min-h-[680px]">
      <Image
        alt="Duas geracoes olhando para o futuro numa campanha ENSA"
        className="object-cover object-center"
        fill
        priority
        sizes="100vw"
        src="/ensa/hero-angola.jpg"
      />
      <div className="hero-overlay absolute inset-0" />
      <Container className="relative flex min-h-[620px] items-center py-12 md:min-h-[680px] md:py-16">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.16em] text-brand-gold">Seguros de Angola</p>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.05] sm:text-5xl md:text-7xl">Protegemos aquilo que mais importa.</h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-white/80 md:text-xl">
            Soluções para pessoas, famílias e empresas, com a solidez da seguradora angolana que acompanha o país desde 1978.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/particulares" size="lg" variant="secondary">
              Conhecer seguros
              <Icon className="h-4 w-4" name="arrow-right" />
            </ButtonLink>
            <ButtonLink className="border-white/25 bg-white/10 text-white hover:bg-white/20" href="#encontrar-seguro" size="lg" variant="outline">
              Encontrar o meu seguro
            </ButtonLink>
          </div>
          <dl className="mt-10 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-3">
            {[
              ["Desde", "1978"],
              ["Rede nacional", "29 agências"],
              ["Sociedade aberta", "BODIVA"],
            ].map(([label, value]) => (
              <div className="rounded-md border border-white/15 bg-white/10 p-4 backdrop-blur" key={label}>
                <dt className="text-xs uppercase tracking-[0.12em] text-white/60">{label}</dt>
                <dd className="mt-1 text-xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
