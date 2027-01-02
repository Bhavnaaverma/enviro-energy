"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { company, telHref } from "@/content/company";
import { footerNav, legalNav } from "@/content/routes";
import { htmlLang, langOf, localHref } from "@/content/lang";
import { navLabel, ui } from "@/content/ui";
import { Logo } from "./Logo";

const link = "inline-flex min-h-11 items-center text-mint hover:text-white hover:underline";

export function Footer() {
  const lang = langOf(usePathname());
  const t = ui[lang];
  return (
    <footer lang={htmlLang[lang]} className="on-dark bg-forest-dark text-small text-mint">
      <div className="shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div className="space-y-5">
          <Logo light />
          <p className="font-head text-lead text-white">{t.tagline}</p>
          <p className="max-w-[30ch]">{t.vendor}</p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={navLabel(group.title, lang)}>
            <p className="mb-2 font-semibold text-white">{navLabel(group.title, lang)}</p>
            <ul>{group.links.map((l) => <li key={l.href}><Link href={localHref(l.href, lang)} className={link}>{navLabel(l.label, lang)}</Link></li>)}</ul>
          </nav>
        ))}
        <div>
          <p className="mb-2 font-semibold text-white">{t.contact}</p>
          <ul>
            {company.phones.map((p) => <li key={p}><a href={telHref(p)} className={link}>{p}</a></li>)}
            <li><a href={`mailto:${company.email}`} className={link}>{company.email}</a></li>
          </ul>
          <address className="mt-2 max-w-[32ch] not-italic">{company.address.street}, {company.address.city} {company.address.postcode}</address>
        </div>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 py-5">
        <p>© 2026 {company.legalName}</p>
        <ul className="flex gap-6">{legalNav.map((l) => <li key={l.href}><Link href={localHref(l.href, lang)} className={link}>{navLabel(l.label, lang)}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
