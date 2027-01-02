import Link from "next/link";
import { home } from "@/content/home";
import { localHref, type Lang } from "@/content/lang";
import { caseStudies, largePlants, type Project } from "@/content/projects";
import { projectsText } from "@/content/projects-page";
import { Icon } from "./Icon";

const termIn = (lang: Lang) => (s: string) => home[lang].terms[s] ?? s;

export function LargePlants({ lang }: { lang: Lang }) {
  const term = termIn(lang);
  return (
    <ul className="grid border-t-2 border-forest md:grid-cols-5 md:gap-4">
      {largePlants.map((p) => (
        <li key={p.place} className="flex items-baseline justify-between gap-4 border-b border-line py-4 md:block md:border-b-0 md:py-6">
          <strong className="whitespace-nowrap font-head text-h2 font-semibold tracking-[-0.03em] text-forest md:max-lg:text-h3">{p.size}</strong>
          <span className="text-right md:mt-1 md:block md:text-left">{term(p.place)}<span className="block text-small text-ink-muted">{term(p.type)}</span></span>
        </li>
      ))}
    </ul>
  );
}

/** A real photo of the finished site. */
export function SitePhoto({ project, lang, priority = false, className = "" }: { project: Project; lang: Lang; priority?: boolean; className?: string }) {
  const term = termIn(lang);
  const src = `/photos/site-${project.slug}`;
  return (
    <picture>
      <source type="image/avif" srcSet={`${src}.avif`} />
      <img src={`${src}.webp`} alt={projectsText[lang].heading(project.size, term(project.type), term(project.place))} width={900} height={506} loading={priority ? "eager" : "lazy"} className={`aspect-video w-full object-cover ${className}`} />
    </picture>
  );
}

export function CaseStudies({ lang }: { lang: Lang }) {
  const term = termIn(lang);
  const t = home[lang].projects;
  const href = (p: Project) => localHref(`/projects/${p.slug}/`, lang);
  return (
    <>
      <ul className="grid gap-5 md:grid-cols-2">
        {caseStudies.filter((p) => p.photo).map((p) => (
          <li key={p.slug}>
            <Link href={href(p)} className="group block overflow-hidden rounded-[20px] border border-line bg-white">
              <span className="block overflow-hidden"><SitePhoto project={p} lang={lang} className="transition-transform duration-500 group-hover:scale-[1.03]" /></span>
              <span className="flex items-center justify-between gap-4 px-5 py-4 md:px-6">
                <span><strong className="block font-head text-h3 font-semibold text-forest">{p.size}</strong><span className="group-hover:underline">{term(p.place)}</span></span>
                <Icon name="arrow" className="text-forest" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="mt-5 overflow-hidden rounded-[20px] border border-line bg-white">
        {caseStudies.map((p) => (
          <li key={p.slug} className="border-b border-line last:border-b-0">
            <Link href={href(p)} className="group grid gap-x-6 gap-y-1 px-5 py-5 transition-colors duration-150 hover:bg-mist md:grid-cols-[110px_1.2fr_1.3fr_auto] md:items-center md:px-8">
              <strong className="font-head text-h3 font-semibold text-forest">{p.size}</strong>
              <span><span className="block font-semibold group-hover:underline">{term(p.place)}</span><span className="block text-small text-ink-muted">{term(p.title)}{p.completed && `, ${term(p.completed)}`}</span></span>
              <span className="text-small text-ink-muted"><span className="block">{t.panels}: {p.panels}</span><span className="block">{t.inverter}: {p.inverter}</span></span>
              <Icon name="arrow" className="text-forest max-md:hidden" />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
