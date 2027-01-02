import type { Lang } from "./lang";

export type Project = {
  slug: string;
  size: string;
  title: string;
  type: string;
  place: string;
  panels: string;
  inverter: string;
  completed?: string;
  photo?: boolean; // a real site photo exists in photos/sites
  note?: Record<Lang, string>;
};

// Completed by Enviro Energy, with full details for a case study.
export const caseStudies: Project[] = [
  { slug: "hapur-113kw", size: "113 kW", title: "Our first commercial plant", type: "commercial solar plant", place: "Hapur, Uttar Pradesh", panels: "Avaada 720 W TOPCon", inverter: "Microtek" },
  { slug: "mahendragarh-school-50kw", size: "50 kW", title: "School solar plant", type: "school solar plant", place: "Mahendragarh, Haryana", panels: "Avaada 720 W TOPCon", inverter: "Microtek", completed: "December 2026" },
  { slug: "hisar-17kw", size: "17 kW", title: "Rooftop plant", type: "rooftop solar plant", place: "Hisar, Haryana", panels: "Waaree 620 Wp", inverter: "Microtek 15 kW", completed: "November 2026",
    photo: true, note: { en: "The work is documented with geo-tagged site photographs.", hi: "काम का रिकॉर्ड जियो-टैग की गई साइट की तस्वीरों में है।" } },
  { slug: "rajdhani-enclave-13kw", size: "13 kW", title: "Rooftop plant", type: "rooftop solar plant", place: "Rajdhani Enclave, Pitampura, Delhi", panels: "Adani Solar", inverter: "Gronsol", completed: "December 2026" },
  { slug: "pitampura-7kw", size: "7 kW", title: "Rooftop plant", type: "rooftop solar plant", place: "Pitampura, Delhi", panels: "Avaada", inverter: "Gronsol", completed: "November 2026",
    photo: true, note: { en: "It is close to our Pitampura office.", hi: "यह हमारे पीतमपुरा ऑफिस के पास है।" } },
];

// Executed by Enviro Energy.
export const largePlants = [
  { size: "5 MW", type: "Solar plant", place: "Uttarakhand" },
  { size: "1.2 MW", type: "Industrial", place: "Punjab" },
  { size: "1 MW", type: "Industrial", place: "Haryana" },
  { size: "750 kW", type: "Industrial", place: "Uttar Pradesh" },
  { size: "500 kW", type: "Commercial rooftop", place: "Delhi NCR" },
];

// Executed by the partner, always credited separately.
export const partnerWork: { name: string; total: string; projects: { name: string; size: string; scope: "installation" | "fullEpc" }[] } = {
  name: "Kadian Infrastructure Pvt Ltd",
  total: "5.25 MW",
  projects: [
    { name: "LG Electronics India Pvt Ltd", size: "3.5 MW", scope: "installation" },
    { name: "Sanatan Dharma College", size: "500 kW", scope: "installation" },
    { name: "True Steels Pvt Ltd", size: "400 kW", scope: "installation" },
    { name: "Sarita Handa Exports Pvt Ltd", size: "300 kW", scope: "installation" },
    { name: "Sun Lord Apparels MFG Co. Pvt Ltd", size: "250 kW", scope: "installation" },
    { name: "Saraswati Group of Colleges", size: "200 kW", scope: "installation" },
    { name: "S M Logistics, Rohtak", size: "100 kW", scope: "fullEpc" },
  ],
};
