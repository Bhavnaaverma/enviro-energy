"use client";

import { useState } from "react";
import { assumptions, billRange, estimate, inr, type CustomerType } from "@/lib/calculator";
import { WhatsAppButton } from "./Button";

export function SolarCalculator({ page }: { page: string }) {
  const [type, setType] = useState<CustomerType>("home");
  const [bill, setBill] = useState<number>(billRange.home.start);
  const range = billRange[type];
  const r = estimate(type, bill);
  const years = r.payback.toFixed(1);

  const rows = [
    ["Suggested system", `${r.kw.toLocaleString("en-IN")} kW`],
    ["Shade-free roof needed", `about ${r.roof.toLocaleString("en-IN")} sq ft`],
    ["Estimated cost", inr(r.cost)],
    ...(type === "home" ? [["PM Surya Ghar subsidy, if eligible", `− ${inr(r.subsidy)}`]] : []),
    ["Estimated cost to you", inr(r.net)],
    ["Yearly bill saving", `up to ${inr(r.yearlySaving)}`],
  ];

  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
      <div className="space-y-8">
        <h2 className="text-h2 text-white">What would solar save you?</h2>
        <fieldset>
          <legend className="sr-only">Customer type</legend>
          <div className="inline-flex rounded-full border border-white/40 p-1">
            {(["home", "business"] as const).map((t) => (
              <label key={t} className="flex min-h-11 cursor-pointer items-center rounded-full px-5 text-white has-checked:bg-white has-checked:font-semibold has-checked:text-forest has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-lime">
                <input type="radio" name="customer" className="sr-only" checked={type === t} onChange={() => { setType(t); setBill(billRange[t].start); }} />
                {t === "home" ? "Home" : "Business or factory"}
              </label>
            ))}
          </div>
        </fieldset>
        <div>
          <label htmlFor="bill" className="block text-mint">Your average monthly electricity bill</label>
          <output htmlFor="bill" className="mt-2 block font-head text-[clamp(2.75rem,8vw,5rem)] font-semibold leading-none tracking-[-0.03em] text-white">{inr(bill)}</output>
          <input id="bill" type="range" className="range mt-4" min={range.min} max={range.max} step={range.step} value={bill} aria-valuetext={inr(bill)} onChange={(e) => setBill(Number(e.target.value))} />
          <div className="flex justify-between text-small text-mint" aria-hidden="true"><span>{inr(range.min)}</span><span>{inr(range.max)}</span></div>
        </div>
        <p className="max-w-[56ch] text-small text-mint">
          Estimate only. It assumes ₹{assumptions.tariff} per unit, {assumptions.unitsPerKwMonth} units a month per kW and {inr(assumptions.costPerKw)} per kW installed. Fixed charges, your tariff, roof and equipment change the result, and the subsidy depends on scheme approval.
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
        <p className="mt-7 font-head text-h3 text-white" aria-live="polite">Pays for itself in about {years} years</p>
        <div aria-hidden="true" className="mt-4 h-3 overflow-hidden rounded-full bg-lime"><div className="h-full bg-amber" style={{ width: `${Math.min(100, (r.payback / 25) * 100)}%` }} /></div>
        <p className="mt-2 text-small text-mint">Shown against a typical 25-year panel life.</p>
        <WhatsAppButton look="accent" className="mt-7 w-full" page={page}
          message={`Hi, my ${type === "home" ? "home" : "business"} electricity bill is about ${inr(bill)} a month. The calculator suggests ${r.kw} kW. Please share an exact quote.`}>
          Get an exact quote
        </WhatsAppButton>
      </div>
    </div>
  );
}
