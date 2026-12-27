export type CustomerType = "home" | "business";

// Planning assumptions shown to the visitor beside the result.
export const assumptions = { tariff: 8, unitsPerKwMonth: 120, sqFtPerKw: 100, costPerKw: 60000, minKw: 3 };

export const billRange = {
  home: { min: 1000, max: 50000, step: 500, start: 4000 },
  business: { min: 10000, max: 1000000, step: 10000, start: 100000 },
} as const;

/** Central PM Surya Ghar subsidy: Rs 30,000/kW to 2 kW, Rs 18,000 for the third, capped at Rs 78,000. */
export function subsidyFor(kw: number) {
  return Math.round(Math.min(kw, 2) * 30000 + Math.min(Math.max(kw - 2, 0), 1) * 18000);
}

export function estimate(type: CustomerType, monthlyBill: number) {
  const a = assumptions;
  const needed = monthlyBill / a.tariff / a.unitsPerKwMonth;
  const kw = Math.max(a.minKw, Math.ceil(needed * 2) / 2);
  const cost = kw * a.costPerKw;
  const subsidy = type === "home" ? subsidyFor(kw) : 0;
  // Savings can never exceed the bill itself.
  const yearlySaving = Math.min(monthlyBill, kw * a.unitsPerKwMonth * a.tariff) * 12;
  const net = cost - subsidy;
  return { kw, roof: kw * a.sqFtPerKw, cost, subsidy, net, yearlySaving, payback: net / yearlySaving };
}

export const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
