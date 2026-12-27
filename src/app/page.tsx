import type { Metadata } from "next";
import Link from "next/link";
import { ButtonLink, WhatsAppButton } from "@/components/Button";
import { Faq } from "@/components/Faq";
import { Hero } from "@/components/Hero";
import { Icon, type IconName } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { Photo, type PhotoName } from "@/components/Photo";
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

function ServiceCard({ href, photo, name, text, wide = false }: { href: string; photo: PhotoName; name: string; text: string; wide?: boolean }) {
  return (
    <Link href={href} className={`group flex flex-col overflow-hidden rounded-[20px] border border-line bg-white ${wide ? "lg:col-span-2 lg:grid lg:grid-cols-[1.6fr_1fr]" : ""}`}>
      <span className={`block overflow-hidden ${wide ? "aspect-video lg:aspect-auto lg:min-h-[380px]" : "aspect-video"}`}>
        <Photo name={photo} alt="" sizes={wide ? "(max-width: 1023px) 100vw, 800px" : "(max-width: 1023px) 100vw, 640px"} className="size-full transition-transform duration-500 group-hover:scale-[1.03]" />
      </span>
      <span className="flex flex-col justify-center p-6 md:p-8">
        <h3 className="text-h3">{name}</h3>
        <span className="mt-2 block text-ink-muted">{text}</span>
        <span className="mt-5 inline-flex items-center gap-2 font-semibold text-forest group-hover:underline">Learn more <Icon name="arrow" /></span>
      </span>
    </Link>
  );
}

export default function Home() {
  return (
    <>
      <JsonLd data={organization} />

      <section className="on-dark -mt-(--header) overflow-hidden bg-forest pt-(--header) text-white">
        <Hero page={PAGE}>
          <div>
            <h1 className="text-display xl:text-[4.5rem]">
              <span className="block">Clean Energy.</span>
              <span className="mt-2 -ml-1 inline-block whitespace-nowrap rounded-full border-2 border-lime px-[0.4em] pb-[0.1em]">Better Future.</span>
            </h1>
            <p className="mt-5 max-w-[46ch] text-lead text-mint md:mt-7">
              Rooftop solar for homes and factories, solar panels for dealers, and EV charging sites. From Delhi, across North India.
            </p>
            <Link href="/projects/" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold underline decoration-lime decoration-2 underline-offset-[6px] hover:text-lime max-md:hidden">
              See our completed projects <Icon name="arrow" />
            </Link>
          </div>
        </Hero>
        <div className="bg-forest-dark">
          <ul className="shell grid gap-6 py-8 md:grid-cols-3 md:gap-8">
            {proof.map((p) => (
              <li key={p.title} className="flex items-start gap-4">
                <Icon name={p.icon} size={30} className="mt-0.5 text-lime" />
                <p><strong className="block font-head font-semibold">{p.title}</strong><span className="text-small text-mint">{p.text}</span></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="shell section-y">
        <div className="mb-12 grid gap-5 lg:grid-cols-2 lg:gap-20">
          <h2 className="text-h2">Clean energy, three ways</h2>
          <p className="text-lead text-ink-muted">
            Enviro Energy Limited is a solar company in Pitampura, New Delhi. We design and install solar for homes from 3 kW, factories and schools, supply solar panels and inverters to dealers and installers, and develop EV charging sites with landowners on a revenue-sharing model.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-2">
          <ServiceCard wide href="/solar/" photo="home" name="Solar installation" text="Design, supply, installation and commissioning for homes, factories, schools and offices, with net metering and maintenance." />
          <ServiceCard href="/solar-panels/" photo="panels" name="Panel and inverter supply" text="Avaada 720 Wp panels as an Authorised Seller, plus other panel and inverter brands for dealers and installers." />
          <ServiceCard href="/ev-charging/" photo="ev" name="EV charging" text="Sites in development. Host a charging station on your land and share the revenue." />
        </div>
        <p className="mt-5 text-small text-ink-muted">Images are representative and do not show Enviro Energy sites.</p>
      </section>

      <section className="section-y bg-mist">
        <div className="shell">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 className="text-h2">Projects we have completed</h2>
            <ButtonLink href="/projects/" look="outline">All projects</ButtonLink>
          </div>
          <ul className="grid border-t-2 border-forest md:grid-cols-5 md:gap-4">
            {largePlants.map((p) => (
              <li key={p.place} className="flex items-baseline justify-between gap-4 border-b border-line py-4 md:block md:border-b-0 md:py-6">
                <strong className="whitespace-nowrap font-head text-h2 font-semibold tracking-[-0.03em] text-forest md:max-lg:text-h3">{p.size}</strong>
                <span className="text-right md:mt-1 md:block md:text-left">{p.place}<span className="block text-small text-ink-muted">{p.type}</span></span>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 text-h3">Recent projects in detail</h3>
          <ul className="mt-5 overflow-hidden rounded-[20px] border border-line bg-white">
            {caseStudies.map((p) => (
              <li key={p.slug} className="border-b border-line last:border-b-0">
                <Link href={`/projects/${p.slug}/`} className="group grid gap-x-6 gap-y-1 px-5 py-5 transition-colors duration-150 hover:bg-mist md:grid-cols-[110px_1.2fr_1.3fr_auto] md:items-center md:px-8">
                  <strong className="font-head text-h3 font-semibold text-forest">{p.size}</strong>
                  <span><span className="block font-semibold group-hover:underline">{p.place}</span><span className="block text-small text-ink-muted">{p.title}{p.completed && `, ${p.completed}`}</span></span>
                  <span className="text-small text-ink-muted"><span className="block">Panels: {p.panels}</span><span className="block">Inverter: {p.inverter}</span></span>
                  <Icon name="arrow" className="text-forest max-md:hidden" />
                </Link>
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
