import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WhatsAppButton } from "@/components/Button";
import { Icon } from "@/components/Icon";
import { SitePhoto } from "@/components/Projects";
import { home } from "@/content/home";
import { alternates, htmlLang, localHref, type Lang } from "@/content/lang";
import { caseStudies } from "@/content/projects";
import { projectsText } from "@/content/projects-page";

const find = (slug: string) => caseStudies.find((p) => p.slug === slug)!;

function text(slug: string, lang: Lang) {
  const p = find(slug);
  const t = projectsText[lang];
  const term = (s: string) => home[lang].terms[s] ?? s;
  const place = term(p.place), type = term(p.type), completed = p.completed && term(p.completed);
  return { p, t, place, type, completed, heading: t.heading(p.size, type, place), summary: t.summary({ ...p, place, type, completed }) };
}

export function projectMetadata(slug: string, lang: Lang): Metadata {
  const { heading: title, summary: description } = text(slug, lang);
  const path = alternates(lang, `/projects/${slug}/`);
  return { title, description, alternates: path, openGraph: { title, description, url: path.canonical, locale: `${lang}_IN` } };
}

export function ProjectPage({ slug, lang }: { slug: string; lang: Lang }) {
  const { p, t, place, type, completed, heading, summary } = text(slug, lang);
  const facts = [[t.size, p.size], [t.place, place], [t.type, type], [t.completed, completed], [home[lang].projects.panels, p.panels], [home[lang].projects.inverter, p.inverter]].filter(([, v]) => v);
  return (
    <div lang={htmlLang[lang]} className="shell pt-8 pb-16 md:pt-12 md:pb-24">
      <Breadcrumbs lang={lang} trail={[{ href: "/projects/", label: t.projects }, { href: `/projects/${slug}/`, label: `${p.size}, ${place}` }]} />
      <h1 className="mt-6 max-w-[22ch] text-h2 first-letter:uppercase">{heading}</h1>
      <p className="mt-5 max-w-[62ch] text-lead text-ink-muted">{summary}{p.note && ` ${p.note[lang]}`}</p>
      <div className={`mt-10 grid items-start gap-8 ${p.photo ? "lg:grid-cols-[1.5fr_1fr] lg:gap-12" : "max-w-[760px]"}`}>
        {p.photo && <SitePhoto project={p} lang={lang} priority className="rounded-card" />}
        <dl className="border-t-2 border-forest">
          {facts.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
              <dt className="text-ink-muted">{k}</dt>
              <dd className="text-right font-semibold first-letter:uppercase">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-card bg-mint p-6 md:p-9">
        <p className="max-w-[36ch] font-head text-h3 font-semibold">{t.ask}</p>
        <WhatsAppButton message={t.similar(p.size, place)} page={`${lang === "hi" ? "Hindi project" : "Project"} ${slug}`}>{t.cta}</WhatsAppButton>
      </div>
      <h2 className="mt-16 mb-4 text-h3">{t.others}</h2>
      <ul className="grid gap-3 md:grid-cols-2">
        {caseStudies.filter((o) => o.slug !== slug).map((o) => (
          <li key={o.slug}>
            <Link href={localHref(`/projects/${o.slug}/`, lang)} className="group flex min-h-14 items-center justify-between gap-4 rounded-[16px] border border-line px-5 py-3 hover:bg-mist">
              <span><strong className="mr-3 font-head font-semibold text-forest">{o.size}</strong>{home[lang].terms[o.place] ?? o.place}</span>
              <Icon name="arrow" className="text-forest" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
