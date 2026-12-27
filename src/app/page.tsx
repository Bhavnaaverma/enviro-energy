import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, WhatsAppButton } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { HeroDrawing } from "@/components/HeroDrawing";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { ProjectIllustration } from "@/components/ProjectIllustration";
import { SolarCalculator } from "@/components/SolarCalculator";
import { company } from "@/content/company";
import { homeFaqs, steps } from "@/content/home";
import { caseStudies, largePlants, partnerWork } from "@/content/projects";

const PAGE = "Homepage";
const title = "Solar Company in Delhi NCR for Homes and Industry | Enviro Energy";
const description =
  "Rooftop solar for homes from 3 kW and for factories, solar panel supply and EV charging sites. Registered PM Surya Ghar vendor and Avaada Authorised Seller.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
};

const proof: { icon: IconName; title: string; text: string }[] = [
  { icon: "shield", title: "Registered PM Surya Ghar vendor", text: "Delhi, Haryana, UP, Rajasthan and Chandigarh" },
  { icon: "panel", title: "Avaada Authorised Seller", text: "720 Wp TOPCon solar panels" },
  { icon: "sun", title: "10+ MW delivered", text: "Including projects by our execution partner" },
];

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${company.url}/#organization`,
      name: company.name,
      legalName: company.legalName,
      slogan: company.tagline,
      url: `${company.url}/`,
      logo: `${company.url}/brand/logo-512.png`,
      email: company.email,
      telephone: company.phones.map((p) => `+91${p}`),
      address: { "@type": "PostalAddress", streetAddress: company.address.street, addressLocality: company.address.city, postalCode: company.address.postcode, addressCountry: "IN" },
    },
    { "@type": "WebSite", "@id": `${company.url}/#website`, url: `${company.url}/`, name: company.name, inLanguage: "en-IN", publisher: { "@id": `${company.url}/#organization` } },
  ],
};

function ServiceLink({ href, icon, name, text, className, muted, children }: { children?: React.ReactNode; href: string; icon: IconName; name: string; text: string; className: string; muted: string }) {
  return (
    <Link href={href} className={`group flex min-h-[250px] flex-col justify-between gap-8 rounded-card p-7 md:p-9 ${className}`}>
      <span className="flex items-start justify-between">
        <Icon name={icon} size={40} />
        <Icon name="arrow" size={26} className="transition-transform duration-150 group-hover:translate-x-1" />
      </span>
      {children}
      <span>
        <h3 className="text-h3">{name}</h3>
        <span className={`mt-2 block max-w-[46ch] ${muted}`}>{text}</span>
      </span>
    </Link>
  );
}

/** Rows of panels in perspective, for the large solar tile. */
function PanelField() {
  return (
    <svg viewBox="0 0 640 210" aria-hidden="true" className="w-full" fill="rgba(140,198,63,.16)" stroke="#8CC63F" strokeWidth="1.8" strokeLinejoin="round">
      <circle cx="560" cy="34" r="16" fill="#F2A900" stroke="none" />
      {[0, 1, 2].map((row) => {
        const w = 84 + row * 14, h = 30 + row * 10, y = 60 + row * 48, start = 100 - row * 44;
        return Array.from({ length: 5 }, (_, i) => {
          const x = start + i * (w + 6);
          return <path key={`${row}-${i}`} d={`M${x} ${y + h}l22-${h}h${w - 22}l-22 ${h}zM${x + 11} ${y + h / 2}h${w - 22}M${x + (w - 22) / 2} ${y + h}l22-${h}`} />;
        });
      })}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />

      <section className="on-dark overflow-hidden bg-forest text-white">
        <div className="shell pt-14 text-center md:pt-24">
          <h1 className="mx-auto text-display">
            Clean Energy. <span className="mt-2 inline-block whitespace-nowrap rounded-full border-2 border-lime px-[0.4em] pb-[0.1em] md:mt-0">Better Future.</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[54ch] text-lead text-mint">
            Rooftop solar for homes and factories, solar panels for dealers, and EV charging sites. From Delhi, across North India.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 md:flex-row">
            <WhatsAppButton look="accent" message="Hi, I'm interested in solar. Please guide me." page={PAGE}>WhatsApp us</WhatsAppButton>
            <ButtonLink href="/projects/" look="outlineDark">See our projects</ButtonLink>
          </div>
        </div>
        <div className="mx-auto mt-10 max-w-[1440px] md:mt-6 md:px-6"><HeroDrawing /></div>
        <ul className="shell grid gap-6 py-10 md:grid-cols-3 md:gap-8 md:py-14">
          {proof.map((p) => (
            <li key={p.title} className="flex items-start gap-4">
              <Icon name={p.icon} size={30} className="mt-0.5 text-lime" />
              <p><strong className="block font-head font-semibold">{p.title}</strong><span className="text-small text-mint">{p.text}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell section-y">
        <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-h2">Clean energy, three ways</h2>
          <p className="text-lead text-ink-muted">
            Enviro Energy Limited is a solar company in Pitampura, New Delhi. We design and install solar for homes from 3 kW, factories and schools, supply solar panels and inverters to dealers and installers, and develop EV charging sites with landowners on a revenue-sharing model.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
          <ServiceLink href="/solar/" icon="sun" name="Solar installation" text="Design, supply, installation and commissioning for homes, factories, schools and offices, with net metering and maintenance." className="on-dark bg-forest text-white lg:col-span-7 lg:row-span-2" muted="text-mint"><PanelField /></ServiceLink>
          <ServiceLink href="/solar-panels/" icon="panel" name="Panel and inverter supply" text="Avaada 720 Wp panels as an Authorised Seller, plus other panel and inverter brands for dealers and installers." className="bg-mint text-ink lg:col-span-5" muted="text-ink" />
          <ServiceLink href="/ev-charging/" icon="ev" name="EV charging" text="Sites in development. Host a charging station on your land and share the revenue." className="border border-line bg-white text-ink lg:col-span-5" muted="text-ink-muted" />
        </div>
      </section>

      <section className="section-y bg-mist">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-h2">Projects we have completed</h2>
            <ButtonLink href="/projects/" look="outline">All projects</ButtonLink>
          </div>
          <ul className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {caseStudies.slice(0, 3).map((p, i) => (
              <li key={p.slug} className={i === 2 ? "md:max-lg:hidden" : ""}>
                <Link href={`/projects/${p.slug}/`} className="group block">
                  <ProjectIllustration scene={p.scene} />
                  <h3 className="mt-5 text-h3 group-hover:underline">{p.size} in {p.place}</h3>
                  <p className="mt-1 text-ink-muted">{p.title}. {p.equipment}.{p.completed && ` Completed ${p.completed}.`}</p>
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-16 text-h3">Larger plants by Enviro Energy</h3>
          <ul className="mt-5 grid border-t border-line-input md:grid-cols-5 md:gap-4">
            {largePlants.map((p) => (
              <li key={p.place} className="flex items-baseline justify-between gap-4 border-b border-line py-4 md:block md:border-b-0 md:py-6">
                <strong className="whitespace-nowrap font-head text-h2 font-semibold tracking-[-0.03em] text-forest md:max-lg:text-h3">{p.size}</strong>
                <span className="text-right md:mt-1 md:block md:text-left">{p.place}<span className="block text-small text-ink-muted">{p.type}</span></span>
              </li>
            ))}
          </ul>
          <p className="mt-8 max-w-[70ch] text-ink-muted">
            A further {partnerWork.total} across {partnerWork.count} projects was executed by our partner, {partnerWork.name}.
          </p>
        </div>
      </section>

      <section id="calculator" className="on-dark section-y bg-forest text-white">
        <div className="shell"><SolarCalculator page={`${PAGE} calculator`} /></div>
      </section>

      <section className="shell section-y">
        <h2 className="max-w-[16ch] text-h2">From first message to switch-on</h2>
        <ol className="mt-12 grid gap-0 lg:grid-cols-5 lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="relative border-l-2 border-lime pb-9 pl-9 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pt-9">
              <span aria-hidden="true" className={`absolute -left-[18px] top-0 flex size-[34px] items-center justify-center rounded-full font-head text-small font-semibold lg:-top-[18px] lg:left-0 ${i === steps.length - 1 ? "bg-amber text-ink" : "bg-forest text-white"}`}>{i + 1}</span>
              <h3 className="text-h3">{s.title}</h3>
              <p className="mt-2 text-ink-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="section-y bg-mist">
        <div className="shell grid gap-10 lg:grid-cols-[4fr_7fr] lg:gap-20">
          <h2 className="text-h2">Questions people ask us</h2>
          <Faq items={homeFaqs} />
        </div>
      </section>

      <section className="on-dark section-y bg-forest text-white">
        <div className="shell flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
          <div>
            <h2 className="max-w-[20ch] text-h2">Send us your electricity bill. We&apos;ll suggest the right system.</h2>
            <p className="mt-4 text-lead text-mint">Message {company.whatsapp} on WhatsApp and we&apos;ll reply as soon as possible.</p>
          </div>
          <WhatsAppButton look="accent" message="Hi, I'd like a solar quote. I'll share my electricity bill here." page={`${PAGE} closing section`}>WhatsApp us</WhatsAppButton>
        </div>
      </section>
    </>
  );
}
