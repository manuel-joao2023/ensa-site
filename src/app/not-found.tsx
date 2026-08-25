import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center bg-white pt-28">
      <div className="container-shell">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">404</p>
        <h1 className="mt-3 text-4xl font-bold text-ink md:text-6xl">Não encontramos esta página.</h1>
        <p className="mt-5 max-w-xl text-lg leading-8 text-muted">O endereco pode ter mudado ou ainda nao foi migrado para a nova experiencia.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/">Voltar ao inicio</ButtonLink>
          <ButtonLink href="/particulares" variant="outline">
            Ver nossos seguros
            <Icon className="h-4 w-4" name="arrow-right" />
          </ButtonLink>
        </div>
        <Link className="mt-6 inline-block text-sm font-semibold text-brand" href="/contactos">
          Preciso de ajuda
        </Link>
      </div>
    </div>
  );
}
