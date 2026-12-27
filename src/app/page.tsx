import type { Metadata } from "next";
import { HomePage } from "@/components/HomePage";
import { home } from "@/content/home";
import { alternates } from "@/content/lang";

const { title, description } = home.en.meta;

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: alternates("en", "/"),
  openGraph: { title, description, url: "/", locale: "en_IN" },
};

export default function Page() {
  return <HomePage lang="en" />;
}
