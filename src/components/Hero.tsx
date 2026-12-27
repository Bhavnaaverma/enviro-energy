"use client";

import { useState } from "react";
import type { Lang } from "@/content/lang";
import { needs as allNeeds, type NeedId } from "@/content/needs";
import { WhatsAppButton } from "./Button";
import { HeroScene } from "./HeroScene";
import { Icon } from "./Icon";

/** `children` is the headline block, passed in from the server page. */
export function Hero({ lang, page, children }: { lang: Lang; page: string; children: React.ReactNode }) {
  const needs = allNeeds[lang];
  const [active, setActive] = useState<NeedId>(needs[0].id);
  const need = needs.find((n) => n.id === active)!;

  return (
    <>
      <div className="shell grid items-center gap-7 pt-7 md:gap-8 md:pt-14 lg:grid-cols-[1fr_440px] lg:gap-16 xl:pt-16">
        {children}
        <div className="on-light rounded-card bg-white p-5 text-ink md:p-7">
          <fieldset>
            <legend className="mb-3 font-head text-h3 font-semibold tracking-[-0.02em]">{lang === "hi" ? "आपको क्या चाहिए?" : "What do you need?"}</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {needs.map((n) => (
                <label key={n.id} className="flex min-h-14 cursor-pointer items-center gap-2 rounded-[16px] border border-line-input px-3 md:gap-2.5 md:px-3.5 transition-colors duration-150 hover:bg-mist has-checked:border-forest has-checked:bg-mint has-checked:ring-1 has-checked:ring-forest has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest">
                  <input type="radio" id={`need-${n.id}`} name="need" value={n.id} checked={active === n.id} onChange={() => setActive(n.id)} className="sr-only" />
                  <Icon name={n.icon} size={22} className="text-forest" />
                  <span className="text-[1rem] leading-tight md:text-body">{n.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          {/* All texts share one grid cell, so the card never changes height. */}
          <div className="my-4 grid" aria-live="polite">
            {needs.map((n) => (
              <p key={n.id} className={`col-start-1 row-start-1 text-ink-muted ${n.id === active ? "" : "invisible"}`}>{n.text}</p>
            ))}
          </div>
          <WhatsAppButton message={need.message} page={`${page} hero`} className="w-full max-md:px-2">{need.cta}</WhatsAppButton>
        </div>
      </div>
      <div className="mt-8 lg:mt-4"><HeroScene active={active} /></div>
    </>
  );
}
