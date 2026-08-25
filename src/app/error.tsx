"use client";

import { Button } from "@/components/ui/button";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="min-h-[60vh] bg-white pt-32">
      <div className="container-shell max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">Erro</p>
        <h1 className="mt-3 text-4xl font-bold text-ink">Algo nao correu como esperado.</h1>
        <p className="mt-4 text-muted">Tente novamente. Se persistir, contacte a equipa tecnica.</p>
        <Button className="mt-6" onClick={reset} type="button">
          Tentar novamente
        </Button>
      </div>
    </div>
  );
}
