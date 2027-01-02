import Link from "next/link";
import { company } from "@/content/company";
import { localHref, type Lang } from "@/content/lang";
import { projectsText } from "@/content/projects-page";
import { JsonLd } from "./JsonLd";

/** Visible trail plus matching BreadcrumbList data. `trail` uses English addresses; the last item is the current page. */
export function Breadcrumbs({ lang, trail }: { lang: Lang; trail: { href: string; label: string }[] }) {
  const items = [{ href: "/", label: projectsText[lang].home }, ...trail].map((i) => ({ ...i, href: localHref(i.href, lang) }));
  return (
    <nav aria-label={lang === "hi" ? "आप यहां हैं" : "Breadcrumb"}>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.label, item: company.url + i.href })) }} />
      <ol className="flex flex-wrap items-center gap-x-2 text-small text-ink-muted">
        {items.map((i, n) => (
          <li key={i.href} className="flex min-h-11 items-center gap-2">
            {n > 0 && <span aria-hidden="true">/</span>}
            {n === items.length - 1 ? <span aria-current="page">{i.label}</span> : <Link href={i.href} className="inline-flex min-h-11 items-center text-forest underline underline-offset-4">{i.label}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
