import Link from "next/link";
import { Icon } from "@/components/ui/icon";

export function Breadcrumb({
  items,
  tone = "dark",
}: {
  items: Array<{ label: string; href?: string }>;
  tone?: "dark" | "light";
}) {
  const muted = tone === "light" ? "text-white/75" : "text-muted";
  const current = tone === "light" ? "text-white" : "text-ink";

  return (
    <nav aria-label="Breadcrumb" className={`text-sm ${muted}`}>
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link className="hover:text-brand" href="/">
            Inicio
          </Link>
        </li>
        {items.map((item) => (
          <li className="flex items-center gap-2" key={item.label}>
            <Icon className={tone === "light" ? "h-4 w-4 -rotate-90 text-white/40" : "h-4 w-4 -rotate-90 text-border"} name="chevron-down" />
            {item.href ? (
              <Link className="hover:text-brand" href={item.href}>
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
