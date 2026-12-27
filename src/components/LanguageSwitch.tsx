"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { htmlLang, langOf, switchTo, translated, type Lang } from "@/content/lang";
import { ui } from "@/content/ui";

const options: { lang: Lang; short: string; name: string }[] = [
  { lang: "en", short: "EN", name: "English" },
  { lang: "hi", short: "हिंदी", name: "हिंदी" },
];

/** Two links with a thumb that stretches across to the chosen language. */
export function LanguageSwitch({ light }: { light: boolean }) {
  const path = usePathname();
  const current = langOf(path);
  // Stay at the same scroll position when both languages show the same page.
  const samePage = translated.includes(switchTo("en", path));

  return (
    <div role="group" aria-label={ui[current].language} className={`toggle lang-switch ${light ? "bg-white/16" : "bg-mint"}`}>
      <span aria-hidden="true" className="toggle-thumb" data-side={current === "en" ? "left" : "right"} />
      {options.map((o) => {
        const on = o.lang === current;
        return (
          <Link key={o.lang} href={switchTo(o.lang, path)} scroll={!samePage} lang={htmlLang[o.lang]} hrefLang={htmlLang[o.lang]} aria-label={o.lang === "en" ? `EN, ${o.name}` : o.name} aria-current={on ? "true" : undefined}
            className={`toggle-option ${on ? "text-forest" : light ? "text-white" : "text-ink-muted hover:text-forest"}`}>
            {o.short}
          </Link>
        );
      })}
    </div>
  );
}
