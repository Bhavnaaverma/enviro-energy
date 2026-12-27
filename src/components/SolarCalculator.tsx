"use client";

import { useState } from "react";
import { calculatorText } from "@/content/calculator";
import type { Lang } from "@/content/lang";
import { assumptions, billRange, estimate, inr, type CustomerType } from "@/lib/calculator";
import { WhatsAppButton } from "./Button";

export function SolarCalculator({ lang, page }: { lang: Lang; page: string }) {
  const t = calculatorText[lang];
  const [type, setType] = useState<CustomerType>("home");
  const [bill, setBill] = useState<number>(billRange.home.start);
  const range = billRange[type];
  const r = estimate(type, bill);
  const years = r.payback.toFixed(1);

  const rows = [
    [t.system, `${r.kw.toLocaleString("en-IN")} kW`],
    [t.roof, t.roofValue(r.roof.toLocaleString("en-IN"))],
    [t.cost, inr(r.cost)],
    ...(type === "home" ? [[t.subsidy, `− ${inr(r.subsidy)}`]] : []),
    [t.net, inr(r.net)],
    [t.saving, t.savingValue(inr(r.yearlySaving))],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="space-y-8">
        <h2 className="text-h2 text-white">{t.title}</h2>
        <fieldset>
          <legend className="sr-only">{t.customerType}</legend>
          <div className="toggle max-w-full bg-white/16">
            <span aria-hidden="true" className="toggle-thumb" data-side={type === "home" ? "left" : "right"} />
            {(["home", "business"] as const).map((c) => (
              <label key={c} className="toggle-option cursor-pointer px-5 text-white has-checked:text-forest has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-lime">
                <input type="radio" name="customer" className="sr-only" checked={type === c} onChange={() => { setType(c); setBill(billRange[c].start); }} />
                {t[c]}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="bill" className="block text-mint">{t.bill}</label>
          <output htmlFor="bill" className="mt-2 block font-head text-[clamp(2.75rem,8vw,5rem)] font-semibold leading-none tracking-[-0.03em] text-white">{inr(bill)}</output>
          <input id="bill" type="range" className="range mt-4" min={range.min} max={range.max} step={range.step} value={bill} aria-valuetext={inr(bill)} onChange={(e) => setBill(Number(e.target.value))} />
          <div className="flex justify-between text-small text-mint" aria-hidden="true"><span>{inr(range.min)}</span><span>{inr(range.max)}</span></div>
        </div>
        <p className="max-w-[56ch] text-small text-mint">
          {t.assumptions(assumptions.tariff, assumptions.unitsPerKwMonth, inr(assumptions.costPerKw))}
        </p>
      </div>
      <div className="rounded-card bg-white/[0.07] p-6 md:p-9">
        <dl>
          {rows.map(([k, v]) => (
            <div key={k} className="flex items-baseline justify-between gap-5 border-b border-white/15 py-3.5">
              <dt className="text-mint">{k}</dt>
              <dd className="text-right font-head font-semibold text-white">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-7 font-head text-h3 text-white" aria-live="polite">{t.payback(years)}</p>
        <div aria-hidden="true" className="mt-4 h-3 overflow-hidden rounded-full bg-lime"><div className="h-full bg-amber" style={{ width: `${Math.min(100, (r.payback / 25) * 100)}%` }} /></div>
        <p className="mt-2 text-small text-mint">{t.life}</p>
        <WhatsAppButton look="accent" className="mt-7 w-full" page={page}
          message={t.message(type, inr(bill), r.kw)}>
          {t.cta}
        </WhatsAppButton>
      </div>
    </div>
  );
}
