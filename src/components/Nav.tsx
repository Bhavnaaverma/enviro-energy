"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mainNav } from "@/content/routes";
import { Icon } from "./Icon";

export function NavLinks({ stacked = false, onSelect }: { stacked?: boolean; onSelect?: () => void }) {
  const path = usePathname();
  const items = stacked ? [...mainNav, { href: "/contact/", label: "Contact" }] : mainNav;
  return items.map(({ href, label }) => {
    const current = path === href;
    return (
      <Link key={href} href={href} onClick={onSelect} aria-current={current ? "page" : undefined}
        className={`flex items-center transition-colors duration-150 ${
          stacked ? "min-h-14 border-b border-line font-head text-h3" : "min-h-11 rounded-full px-4 text-[1rem]"
        } ${current ? "font-semibold text-forest" : "text-ink hover:text-leaf"}`}>
        {label}
      </Link>
    );
  });
}

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button ref={button} type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}
        className="flex size-12 items-center justify-center rounded-full border border-line-input text-forest">
        <Icon name={open ? "close" : "menu"} size={22} />
      </button>
      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pb-8 pt-2 md:px-8">
        <NavLinks stacked onSelect={() => setOpen(false)} />
      </nav>
    </div>
  );
}
