"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { htmlLang, langOf, switchTo, translated, type Lang } from "@/content/lang";
import { ui } from "@/content/ui";

const options: { lang: Lang; short: string; name: string }[] = [
  { lang: "en", short: "EN", name: "English" },
  { lang: "hi", short: "हिं", name: "हिंदी" },
];

/** Two links with a thumb that eases across to the chosen language. */
export function LanguageSwitch({ light }: { light: boolean }) {
  const path = usePathname();
  const current = langOf(path);
  // Stay at the same scroll position when both languages show the same page.
  const samePage = translated.includes(switchTo("en", path));

  return (
    <div role="group" aria-label={ui[current].language} className={`lang-switch ${light ? "border-white/45" : "border-line-input"}`}>
      <span aria-hidden="true" className={`lang-thumb ${light ? "bg-white" : "bg-forest"}`} data-lang={current} />
      {options.map((o) => {
        const on = o.lang === current;
        return (
          <Link key={o.lang} href={switchTo(o.lang, path)} scroll={!samePage} lang={htmlLang[o.lang]} hrefLang={htmlLang[o.lang]} aria-label={o.lang === "en" ? `EN, ${o.name}` : o.name} aria-current={on ? "true" : undefined}
            className={`lang-option ${on === light ? "text-forest" : "text-white"}`}>
            {o.short}
          </Link>
        );
      })}
    </div>
  );
}
