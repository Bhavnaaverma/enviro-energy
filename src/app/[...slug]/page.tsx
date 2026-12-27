// TEMPORARY: stand-in for approved routes that are not built yet, so links work
// during homepage review. Remove a route here once its real page exists.
import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import { footerNav, legalNav, mainNav } from "@/content/routes";
import { caseStudies } from "@/content/projects";

const pending = new Map(
  [
    ...caseStudies.map((p) => ({ href: `/projects/${p.slug}/`, label: `${p.size} in ${p.place}` })),
    ...footerNav.flatMap((g) => g.links),
    ...legalNav,
    ...mainNav,
  ].map((r) => [r.href, r.label]),
);

type Props = { params: Promise<{ slug: string[] }> };
const labelOf = async ({ params }: Props) => pending.get(`/${(await params).slug.join("/")}/`);

export const dynamicParams = false;
export const generateStaticParams = () => [...pending.keys()].map((href) => ({ slug: href.split("/").filter(Boolean) }));
export const generateMetadata = async (props: Props): Promise<Metadata> => ({ title: await labelOf(props), robots: { index: false, follow: false } });

export default async function Pending(props: Props) {
  return (
    <div className="shell section-y">
      <h1 className="text-h2">{await labelOf(props)}</h1>
      <p className="mt-4 mb-8 text-ink-muted">This page is not built yet. It follows once the homepage design is approved.</p>
      <ButtonLink href="/">Back to homepage</ButtonLink>
    </div>
  );
}
