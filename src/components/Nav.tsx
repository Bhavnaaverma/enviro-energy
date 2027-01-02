"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { langOf, localHref } from "@/content/lang";
import { mainNav } from "@/content/routes";
import { navLabel } from "@/content/ui";

/** Desktop links with one highlight that glides to the hovered or focused link. */
export function NavLinks({ light }: { light: boolean }) {
  const path = usePathname();
  const [spot, setSpot] = useState<{ x: number; width: number } | null>(null);
  const [shown, setShown] = useState(false);

  const point = (e: React.SyntheticEvent<HTMLElement>) => {
    const { offsetLeft, offsetWidth } = e.currentTarget;
    setSpot({ x: offsetLeft, width: offsetWidth });
    setShown(true);
  };

  return (
    <div className="relative flex items-center" onPointerLeave={() => setShown(false)} onBlur={() => setShown(false)}>
      <span aria-hidden="true" className={`absolute inset-y-0 left-0 rounded-full transition-[transform,width,opacity,background-color] duration-300 ease-out ${light ? "bg-white/15" : "bg-mint"} ${shown ? "opacity-100" : "opacity-0"}`}
        style={spot ? { width: spot.width, transform: `translateX(${spot.x}px)` } : undefined} />
      {mainNav.map((l) => ({ ...l, href: localHref(l.href, langOf(path)) })).map(({ href, label }) => (
        <Link key={href} href={href} onPointerEnter={point} onFocus={point} aria-current={path === href ? "page" : undefined}
          className={`relative flex min-h-11 items-center whitespace-nowrap rounded-full px-3 text-[1rem] xl:px-4 transition-colors duration-300 aria-[current]:font-semibold ${light ? "text-white" : "text-ink aria-[current]:text-forest"}`}>
          {navLabel(label, langOf(path))}
        </Link>
      ))}
    </div>
  );
}

export function MobileLinks({ onSelect }: { onSelect: () => void }) {
  const path = usePathname();
  return [...mainNav, { href: "/contact/", label: "Contact" }].map((l) => ({ ...l, href: localHref(l.href, langOf(path)) })).map(({ href, label }) => (
    <Link key={href} href={href} onClick={onSelect} aria-current={path === href ? "page" : undefined}
      className="flex min-h-14 items-center border-b border-line font-head text-h3 text-ink last:border-b-0 aria-[current]:font-semibold aria-[current]:text-forest">
      {navLabel(label, langOf(path))}
    </Link>
  ));
}
