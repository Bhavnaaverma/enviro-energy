"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { htmlLang, langOf } from "@/content/lang";
import { ui } from "@/content/ui";
import { WhatsAppButton } from "./Button";
import { Icon } from "./Icon";
import { LanguageSwitch } from "./LanguageSwitch";
import { Logo } from "./Logo";
import { MobileLinks, NavLinks } from "./Nav";

// Pages that open with a dark hero, where the header sits transparently on top of it.
const darkHeroPages = ["/", "/hi/"];

export function Header() {
  const path = usePathname();
  const lang = langOf(path);
  const t = ui[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const marker = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  const pill = scrolled || open;
  const light = darkHeroPages.includes(path) && !pill;

  // The build sets this for the first page; keep it right when the visitor switches language.
  useEffect(() => { document.documentElement.lang = htmlLang[lang]; }, [lang]);

  // Cheaper than a scroll listener: fires only when the page leaves or returns to the top.
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(marker.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <>
      <div ref={marker} aria-hidden="true" className="absolute top-0 h-6 w-px" />
      <header ref={header} lang={htmlLang[lang]} className={`site-header fixed inset-x-0 top-0 z-40 ${light ? "on-dark" : ""}`} data-pill={pill}>
        <div className="header-bar relative mx-auto flex items-center justify-between gap-3 md:gap-5">
          <Link href={t.home} aria-label={t.homeLabel} className="header-logo shrink-0"><Logo light={light} /></Link>
          <nav aria-label={t.mainMenu} className="hidden lg:block"><NavLinks light={light} /></nav>
          <div className="flex items-center gap-2.5 lg:gap-3">
            <LanguageSwitch light={light} />
            <div className="hidden lg:block">
              <WhatsAppButton look={light ? "accent" : "primary"} message={t.hello} page={`Website menu${t.source}`} className="header-cta">{t.whatsapp}</WhatsAppButton>
            </div>
            <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? t.closeMenu : t.openMenu} onClick={() => setOpen(!open)}
              className={`flex size-12 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${light ? "border-white/60 text-white" : "border-line-input text-forest"}`}>
              <Icon name={open ? "close" : "menu"} size={22} />
            </button>
          </div>
        </div>
        <nav id="mobile-menu" aria-label={t.mainMenu} inert={!open}
          className={`mx-3 mt-2 origin-top rounded-card bg-white px-6 py-3 shadow-[0_24px_60px_-20px_rgba(8,61,32,.45)] transition-[opacity,transform,visibility] duration-250 ease-out lg:hidden ${open ? "" : "invisible -translate-y-2 scale-[.98] opacity-0"}`}>
          <MobileLinks onSelect={() => setOpen(false)} />
        </nav>
      </header>
    </>
  );
}
