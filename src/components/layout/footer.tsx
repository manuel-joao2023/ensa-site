import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { footerNavigation, siteConfig } from "@/data/site";

const groups = [
  ["PARTICULARES", footerNavigation.particulares],
  ["EMPRESAS", footerNavigation.empresas],
  ["ENSA", footerNavigation.ensa],
  ["INVESTIDORES", footerNavigation.investidores],
  ["SUPORTE", footerNavigation.suporte],
] as const;

export function Footer() {
  return (
    <footer className="bg-ink text-white">
      <Container className="py-12 md:py-16">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <span className="inline-flex rounded-sm bg-white px-2 py-1">
              <Image alt="ENSA Seguros de Angola" height={42} src="/ensa/logo.png" width={118} />
            </span>
            <p className="mt-5 max-w-sm text-lg font-semibold">Protegemos o seu futuro.</p>
            <div className="mt-6 space-y-3 text-sm leading-6 text-white/70">
              <p>{siteConfig.address}</p>
              <p>{siteConfig.phone}</p>
              <p>{siteConfig.email}</p>
            </div>
          </div>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
            {groups.map(([title, links]) => (
              <div key={title}>
                <h2 className="text-xs font-bold uppercase tracking-[0.14em] text-brand-gold">{title}</h2>
                <ul className="mt-4 space-y-3 text-sm text-white/75">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link className="hover:text-white" href={link.href}>
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 grid min-w-0 gap-6 border-t border-white/10 pt-8 md:grid-cols-[minmax(0,1fr)_360px] md:items-center">
          <div className="min-w-0 text-sm text-white/60">
            <p className="break-words">© ENSA - Seguros de Angola, S.A., Sociedade Aberta</p>
            <div className="mt-3 flex flex-wrap gap-4">
              <Link className="hover:text-white" href="/privacidade">
                Privacidade
              </Link>
              <Link className="hover:text-white" href="/cookies">
                Cookies
              </Link>
              <Link className="hover:text-white" href="/ajuda">
                Ajuda
              </Link>
            </div>
          </div>
          <form className="flex min-w-0 flex-col gap-2 sm:flex-row">
            <label className="sr-only" htmlFor="newsletter-email">
              E-mail para newsletter
            </label>
            <input
              className="min-h-11 min-w-0 flex-1 rounded-sm border border-white/15 bg-white/10 px-3 text-sm text-white placeholder:text-white/50"
              id="newsletter-email"
              placeholder="o seu e-mail"
              type="email"
            />
            <button
              aria-describedby="newsletter-note"
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-brand-gold px-4 text-sm font-semibold text-ink sm:w-auto"
              type="button"
            >
              Subscrever
              <Icon className="h-4 w-4" name="arrow-right" />
            </button>
            <span className="sr-only" id="newsletter-note">
              Integração de newsletter pendente de endpoint oficial.
            </span>
          </form>
        </div>
      </Container>
    </footer>
  );
}
