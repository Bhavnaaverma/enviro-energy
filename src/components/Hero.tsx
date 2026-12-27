"use client";

import { useState } from "react";
import { needs, type NeedId } from "@/content/needs";
import { WhatsAppButton } from "./Button";
import { Icon } from "./Icon";
import { Photo } from "./Photo";

/** `children` is the headline block, passed in from the server page. */
export function Hero({ page, children }: { page: string; children: React.ReactNode }) {
  const first = needs[0].id;
  const [active, setActive] = useState<NeedId>(first);
  // Other photos download only once the visitor reaches for the choices.
  const [ready, setReady] = useState(false);
  const [loaded, setLoaded] = useState<NeedId[]>([first]);
  // Keep the last loaded photo on screen until the newly chosen one has arrived.
  const [previous, setPrevious] = useState<NeedId>(first);
  const visible = loaded.includes(active) ? active : previous;
  const need = needs.find((n) => n.id === active)!;

  const choose = (id: NeedId) => {
    setReady(true);
    setPrevious(visible);
    setActive(id);
  };

  return (
    <>
      <div className="on-dark relative isolate overflow-hidden bg-forest-dark text-white">
        <div className="absolute inset-0 -z-10">
          {needs.map((n) =>
            n.id === first || ready ? (
              <div key={n.id} className={`absolute inset-0 transition-opacity duration-500 ${n.id === visible ? "opacity-100" : "opacity-0"}`}>
                <Photo name={n.id} alt="" sizes="(max-width: 767px) 180vw, 100vw" priority className="size-full"
                  onLoad={() => setLoaded((l) => (l.includes(n.id) ? l : [...l, n.id]))} />
              </div>
            ) : null,
          )}
          <div className="hero-shade absolute inset-0" />
        </div>
        <div className="shell flex min-h-[336px] items-end pb-14 pt-20 md:min-h-[480px] md:items-center md:pb-28 md:pt-16 xl:min-h-[548px]">{children}</div>
        <p className="absolute right-5 top-3 rounded-full bg-forest-dark/80 px-3 py-0.5 text-[0.8125rem] text-white md:bottom-24 md:right-8 md:top-auto lg:right-12">Representative image</p>
      </div>

      <div className="shell relative -mt-7 md:-mt-20">
        <div className="rounded-[20px] bg-white p-4 text-ink shadow-[0_24px_60px_-20px_rgba(8,61,32,.38)] md:p-6" onPointerEnter={() => setReady(true)} onFocus={() => setReady(true)}>
          <fieldset>
            <legend className="sr-only">What do you need?</legend>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-4 md:gap-3">
              {needs.map((n) => (
                <label key={n.id} className="flex min-h-14 cursor-pointer items-center gap-2 rounded-field border border-line-input px-3 transition-colors duration-150 hover:bg-mist has-checked:border-forest has-checked:bg-forest has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-forest md:min-h-16 md:gap-3 md:px-4">
                  <input type="radio" name="need" value={n.id} checked={active === n.id} onChange={() => choose(n.id)} className="sr-only" />
                  <Icon name={n.icon} size={22} />
                  <span className="text-[1rem] leading-tight">{n.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-3 grid items-center gap-3 md:mt-5 md:grid-cols-[1fr_auto] md:gap-8">
            {/* All texts share one grid cell, so the panel never changes height. */}
            <div className="grid" aria-live="polite">
              {needs.map((n) => (
                <p key={n.id} className={`col-start-1 row-start-1 self-center leading-[1.5] text-ink-muted ${n.id === active ? "" : "invisible"}`}>{n.text}</p>
              ))}
            </div>
            <WhatsAppButton message={need.message} page={`${page} hero`} className="max-md:px-2 md:min-w-[300px]">{need.cta}</WhatsAppButton>
          </div>
        </div>
      </div>
    </>
  );
}
