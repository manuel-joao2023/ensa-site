export function Accordion({
  items,
}: {
  items: Array<{
    question: string;
    answer: string;
  }>;
}) {
  return (
    <div className="divide-y divide-border rounded-md border border-border bg-white">
      {items.map((item, index) => (
        <details className="group" key={item.question} open={index === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-ink">
            {item.question}
            <span className="text-brand transition group-open:rotate-45">+</span>
          </summary>
          <p className="px-5 pb-5 text-sm leading-7 text-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
