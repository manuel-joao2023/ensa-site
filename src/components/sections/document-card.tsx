import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { InvestorDocument } from "@/types/content";

const documentTypeLabels: Record<InvestorDocument["type"], string> = {
  "Relatorio e Contas": "Relatório e Contas",
  Trimestral: "Trimestral",
  Semestral: "Semestral",
  "Fundo de Pensoes": "Fundo de Pensões",
  Comunicado: "Comunicado",
  Governance: "Governo Societário",
};

export function DocumentCard({ document }: { document: InvestorDocument }) {
  return (
    <article className="rounded-md border border-border bg-white p-5">
      <div className="flex items-start gap-4">
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-sm bg-brand/10 text-brand">
          <Icon className="h-5 w-5" name="file" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-red">{documentTypeLabels[document.type]}</p>
          <h3 className="mt-2 font-bold leading-snug text-ink">{document.title}</h3>
          <p className="mt-2 text-sm text-muted">{document.year}</p>
          {document.note ? <p className="mt-3 text-sm leading-6 text-muted">{document.note}</p> : null}
        </div>
      </div>
      <div className="mt-5">
        {document.href ? (
          <ButtonLink href={document.href} size="sm" variant="outline">
            Download
            <Icon className="h-4 w-4" name="download" />
          </ButtonLink>
        ) : (
          <span className="inline-flex min-h-10 items-center rounded-sm border border-dashed border-border px-3 text-sm font-semibold text-muted">
            PDF pendente
          </span>
        )}
      </div>
    </article>
  );
}
