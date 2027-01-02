import { WhatsAppButton } from "@/components/Button";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CaseStudies, LargePlants } from "@/components/Projects";
import { htmlLang, type Lang } from "@/content/lang";
import { partnerWork } from "@/content/projects";
import { projectsText } from "@/content/projects-page";

export function ProjectsPage({ lang }: { lang: Lang }) {
  const t = projectsText[lang];
  return (
    <div lang={htmlLang[lang]}>
      <section className="shell pt-8 pb-16 md:pt-12 md:pb-24">
        <Breadcrumbs lang={lang} trail={[{ href: "/projects/", label: t.projects }]} />
        <h1 className="mt-6 text-display">{t.title}</h1>
        <p className="mt-5 max-w-[68ch] text-lead text-ink-muted">{t.lead}</p>
        <h2 className="mt-14 mb-5 text-h3">{t.large}</h2>
        <LargePlants lang={lang} />
      </section>
      <section className="section-y bg-mist">
        <div className="shell">
          <h2 className="mb-8 text-h2">{t.recent}</h2>
          <CaseStudies lang={lang} />
        </div>
      </section>
      <section className="shell section-y">
        <h2 className="text-h2">{t.partnerTitle}</h2>
        <p className="mt-4 mb-8 max-w-[68ch] text-lead text-ink-muted">{t.partnerLead}</p>
        <table className="w-full border-t-2 border-forest text-left">
          <thead className="text-small text-ink-muted max-md:sr-only">
            <tr><th scope="col" className="py-3 pr-6 font-normal">{t.client}</th><th scope="col" className="py-3 pr-6 font-normal">{t.scope}</th><th scope="col" className="py-3 text-right font-normal">{t.size}</th></tr>
          </thead>
          <tbody>
            {partnerWork.projects.map((p) => (
              <tr key={p.name} className="border-t border-line align-top max-md:grid max-md:grid-cols-[1fr_auto] max-md:gap-x-4 max-md:py-4">
                <th scope="row" className="font-semibold md:w-[36%] md:py-4 md:pr-6">{p.name}</th>
                <td className="text-ink-muted max-md:order-3 max-md:col-span-2 max-md:text-small md:py-4 md:pr-6">{t[p.scope]}</td>
                <td className="text-right font-head font-semibold whitespace-nowrap text-forest md:py-4">{p.size}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-5 max-w-[80ch] text-small text-ink-muted">{t.partnerNote}</p>
        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 rounded-card bg-mint p-6 md:p-9">
          <p className="max-w-[36ch] font-head text-h3 font-semibold">{t.ask}</p>
          <WhatsAppButton message={t.message} page={lang === "hi" ? "Hindi projects" : "Projects"}>{t.cta}</WhatsAppButton>
        </div>
      </section>
    </div>
  );
}
