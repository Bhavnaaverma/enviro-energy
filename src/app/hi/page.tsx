import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { home } from "@/content/home";
import { alternates } from "@/content/lang";

const { title, description } = home.hi.meta;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates("hi", "/"),
  openGraph: { title, description, url: "/hi/", locale: "hi_IN" },
};

export default function Page() {
  return <HomePage lang="hi" />;
}
