import { Icon } from "./Icon";

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="border-b border-line">
      {items.map(({ q, a }) => (
        <details key={q} className="border-t border-line">
          <summary className="flex min-h-14 items-center justify-between gap-6 py-5 font-head text-lead">
            <h3 className="font-head text-[1em] font-semibold tracking-normal">{q}</h3>
            <Icon name="plus" className="faq-icon text-forest transition-transform duration-150" />
          </summary>
          <p className="max-w-[62ch] pb-6 text-ink-muted">{a}</p>
        </details>
      ))}
    </div>
  );
}
