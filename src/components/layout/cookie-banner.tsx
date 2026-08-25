"use client";

import { useState } from "react";
import { Button, ButtonLink } from "@/components/ui/button";

export function CookieBanner() {
  const [accepted, setAccepted] = useState(
    () => typeof window !== "undefined" && window.localStorage.getItem("ensa-cookie-consent") === "accepted",
  );

  if (accepted) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-2 right-2 z-[70] mx-auto max-w-[720px] rounded-md border border-border bg-white p-4 shadow-[var(--shadow-soft)]">
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <p className="font-semibold text-ink">Preferências de cookies</p>
          <p className="mt-1 text-sm leading-6 text-muted">
            Estrutura preparada para preferências. Nenhum analytics foi configurado nesta versão.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ButtonLink href="/cookies" variant="outline">
            Detalhes
          </ButtonLink>
          <Button
            onClick={() => {
              window.localStorage.setItem("ensa-cookie-consent", "accepted");
              setAccepted(true);
            }}
            type="button"
          >
            Aceitar
          </Button>
        </div>
      </div>
    </div>
  );
}
