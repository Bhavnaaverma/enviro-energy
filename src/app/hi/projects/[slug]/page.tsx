import { ProjectPage, projectMetadata } from "@/components/ProjectPage";
import { caseStudies } from "@/content/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => caseStudies.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props) => projectMetadata((await params).slug, "hi");

export default async function Page({ params }: Props) {
  return <ProjectPage slug={(await params).slug} lang="hi" />;
}
