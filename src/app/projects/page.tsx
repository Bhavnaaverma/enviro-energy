import type { Metadata } from "next";
import { ProjectsPage } from "@/components/ProjectsPage";
import { alternates } from "@/content/lang";
import { projectsText } from "@/content/projects-page";

const { title, description } = projectsText.en.meta;

export const metadata: Metadata = {
  title,
  description,
  alternates: alternates("en", "/projects/"),
  openGraph: { title, description, url: "/projects/", locale: "en_IN" },
};

export default function Page() {
  return <ProjectsPage lang="en" />;
}
