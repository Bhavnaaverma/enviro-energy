export type Project = {
  slug: string;
  size: string;
  title: string;
  place: string;
  panels: string;
  inverter: string;
  completed?: string;
};

// Completed by Enviro Energy, with full details for a case study.
export const caseStudies: Project[] = [
  { slug: "hapur-113kw", size: "113 kW", title: "Our first commercial plant", place: "Hapur, Uttar Pradesh", panels: "Avaada 720 W TOPCon", inverter: "Microtek" },
  { slug: "mahendragarh-school-50kw", size: "50 kW", title: "School solar plant", place: "Mahendragarh, Haryana", panels: "Avaada 720 W TOPCon", inverter: "Microtek", completed: "December 2026" },
  { slug: "hisar-17kw", size: "17 kW", title: "Rooftop plant", place: "Hisar, Haryana", panels: "Waaree 620 Wp", inverter: "Microtek 15 kW", completed: "November 2026" },
  { slug: "rajdhani-enclave-13kw", size: "13 kW", title: "Rooftop plant", place: "Rajdhani Enclave, Pitampura, Delhi", panels: "Adani Solar", inverter: "Gronsol", completed: "December 2026" },
  { slug: "pitampura-7kw", size: "7 kW", title: "Rooftop plant", place: "Pitampura, Delhi", panels: "Avaada", inverter: "Gronsol", completed: "November 2026" },
];

// Executed by Enviro Energy, confirmed by the owner on 27 December 2026.
export const largePlants = [
  { size: "5 MW", type: "Solar plant", place: "Uttarakhand" },
  { size: "1.2 MW", type: "Industrial", place: "Punjab" },
  { size: "1 MW", type: "Industrial", place: "Haryana" },
  { size: "750 kW", type: "Industrial", place: "Uttar Pradesh" },
  { size: "500 kW", type: "Commercial rooftop", place: "Delhi NCR" },
];

// Executed by the partner, always credited separately.
export const partnerWork = { name: "Kadian Infrastructure Pvt Ltd", total: "5.25 MW", count: "seven" };
