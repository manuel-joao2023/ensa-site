"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SearchDialog } from "@/components/search/search-dialog";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { mainNavigation } from "@/data/site";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const homeTop = pathname === "/" && !scrolled && !mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 top-0 z-50 transition duration-300",
        homeTop ? "text-white" : "glass-header text-ink",
      )}
      onMouseLeave={() => setActive(null)}
    >
      <Container>
        <div className="flex min-h-20 items-center justify-between gap-4">
          <Link aria-label="ENSA - inicio" className="inline-flex shrink-0 items-center" href="/">
            <span className={cn("flex h-12 w-[118px] items-center justify-center rounded-sm bg-white px-2 py-1", homeTop ? "shadow-lg" : "")}>
              <Image alt="ENSA Seguros de Angola" className="h-10 w-auto" height={42} priority src="/ensa/logo.png" width={118} />
            </span>
          </Link>
          <nav aria-label="Navegacao principal" className="hidden items-center gap-1 lg:flex">
            {mainNavigation.map((item) => (
              <div key={item.label} onFocus={() => setActive(item.label)} onMouseEnter={() => setActive(item.label)}>
                <Link
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1 rounded-sm px-3 text-sm font-semibold whitespace-nowrap transition",
                    homeTop ? "hover:bg-white/10" : "hover:bg-brand/10 hover:text-brand",
                  )}
                  href={item.href}
                  onClick={() => setActive(null)}
                >
                  {item.label}
                  {item.children ? <Icon className="h-4 w-4" name="chevron-down" /> : null}
                </Link>
              </div>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <SearchDialog tone={homeTop ? "light" : "dark"} />
            <ButtonLink href="/sinistros" size="sm" variant={homeTop ? "secondary" : "outline"}>
              Participar Sinistro
            </ButtonLink>
            <ButtonLink href="/servicos#area-cliente" size="sm" variant="secondary">
              Área do Cliente
            </ButtonLink>
          </div>
          <div className="flex items-center gap-2 lg:hidden">
            <SearchDialog tone={homeTop ? "light" : "dark"} />
            <button
              aria-expanded={mobileOpen}
              aria-label="Abrir menu"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-sm transition",
                homeTop ? "bg-white/10 text-white" : "bg-surface-strong text-brand",
              )}
              onClick={() => setMobileOpen((value) => !value)}
              type="button"
            >
              <Icon className="h-5 w-5" name={mobileOpen ? "x" : "menu"} />
            </button>
          </div>
        </div>
        {active ? <MegaMenu active={active} /> : null}
      </Container>
      {mobileOpen ? <MobileMenu onNavigate={() => setMobileOpen(false)} /> : null}
    </header>
  );
}

function MegaMenu({ active }: { active: string }) {
  const item = mainNavigation.find((entry) => entry.label === active);

  if (!item?.children) {
    return null;
  }

  return (
    <div className="hidden pb-4 lg:block">
      <div className="grid grid-cols-[300px_1fr] overflow-hidden rounded-md border border-border bg-white text-ink shadow-[var(--shadow-soft)]">
        <div className="bg-surface-strong p-6">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{item.label}</p>
          <p className="mt-3 text-sm leading-6 text-muted">{item.description ?? "Acesso rapido a conteudos ENSA."}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 p-4 xl:grid-cols-3">
          {item.children.map((child) => (
            <Link className="rounded-sm p-4 transition hover:bg-brand/10 hover:text-brand" href={child.href} key={child.href}>
              <span className="font-semibold">{child.label}</span>
              {child.description ? <span className="mt-1 block text-sm text-muted">{child.description}</span> : null}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="border-t border-border bg-white text-ink shadow-[var(--shadow-soft)] lg:hidden">
      <Container className="py-5">
        <nav aria-label="Menu mobile" className="grid gap-2">
          {mainNavigation.map((item) => (
            <Link
              className="flex min-h-12 items-center justify-between rounded-sm border border-border px-4 font-semibold"
              href={item.href}
              key={item.href}
              onClick={onNavigate}
            >
              {item.label}
              <Icon className="h-4 w-4 text-brand" name="arrow-right" />
            </Link>
          ))}
        </nav>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <ButtonLink href="/sinistros" onClick={onNavigate} variant="outline">
            Participar Sinistro
          </ButtonLink>
          <ButtonLink href="/servicos#area-cliente" onClick={onNavigate}>
            Área do Cliente
          </ButtonLink>
        </div>
      </Container>
    </div>
  );
}
