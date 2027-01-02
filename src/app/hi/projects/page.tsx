import type { Metadata } from "next";
import { ProjectsPage } from "@/components/ProjectsPage";
import { alternates } from "@/content/lang";
import { projectsText } from "@/content/projects-page";

const { title, description } = projectsText.hi.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("hi", "/projects/"),
  openGraph: { title, description, url: "/hi/projects/", locale: "hi_IN" },
};

export default function Page() {
  return <ProjectsPage lang="hi" />;
}
