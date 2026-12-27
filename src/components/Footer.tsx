import Link from "next/link";
import { company, telHref } from "@/content/company";
import { footerNav, legalNav } from "@/content/routes";
import { Logo } from "./Logo";

const link = "inline-flex min-h-11 items-center text-mint hover:text-white hover:underline";

export function Footer() {
  return (
    <footer className="on-dark bg-forest-dark text-small text-mint">
      <div className="shell grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1.2fr]">
        <div className="space-y-5">
          <span className="inline-block rounded-[20px] bg-white px-4 py-2.5"><Logo /></span>
          <p className="font-head text-lead text-white">{company.tagline}</p>
          <p className="max-w-[30ch]">Registered PM Surya Ghar vendor in {company.states.slice(0, -1).join(", ")} and {company.states.at(-1)}.</p>
        </div>
        {footerNav.map((group) => (
          <nav key={group.title} aria-label={group.title}>
            <p className="mb-2 font-semibold text-white">{group.title}</p>
            <ul>{group.links.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
          </nav>
        ))}
        <div>
          <p className="mb-2 font-semibold text-white">Contact</p>
          <ul>
            {company.phones.map((p) => <li key={p}><a href={telHref(p)} className={link}>{p}</a></li>)}
            <li><a href={`mailto:${company.email}`} className={link}>{company.email}</a></li>
          </ul>
          <address className="mt-2 max-w-[32ch] not-italic">{company.address.street}, {company.address.city} {company.address.postcode}</address>
        </div>
      </div>
      <div className="shell flex flex-wrap items-center justify-between gap-x-6 border-t border-white/15 py-5">
        <p>© 2026 {company.legalName}</p>
        <ul className="flex gap-6">{legalNav.map((l) => <li key={l.href}><Link href={l.href} className={link}>{l.label}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
