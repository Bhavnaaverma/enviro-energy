export type ProjectScene = "factory" | "school" | "home";

export type Project = {
  slug: string;
  size: string;
  title: string;
  place: string;
  equipment: string;
  completed?: string;
  scene: ProjectScene;
};

// Completed by Enviro Energy, with full details for a case study.
export const caseStudies: Project[] = [
  { slug: "hapur-113kw", size: "113 kW", title: "Our first commercial plant", place: "Hapur, Uttar Pradesh", equipment: "Avaada 720 W TOPCon panels, Microtek inverters", scene: "factory" },
  { slug: "mahendragarh-school-50kw", size: "50 kW", title: "School solar plant", place: "Mahendragarh, Haryana", equipment: "Avaada 720 W TOPCon panels, Microtek inverters", completed: "December 2026", scene: "school" },
  { slug: "hisar-17kw", size: "17 kW", title: "Rooftop plant", place: "Hisar, Haryana", equipment: "Waaree 620 Wp panels, Microtek 15 kW inverter", completed: "November 2026", scene: "home" },
  { slug: "rajdhani-enclave-13kw", size: "13 kW", title: "Rooftop plant", place: "Rajdhani Enclave, Pitampura, Delhi", equipment: "Adani Solar panels, Gronsol inverter", completed: "December 2026", scene: "home" },
  { slug: "pitampura-7kw", size: "7 kW", title: "Rooftop plant", place: "Pitampura, Delhi", equipment: "Avaada panels, Gronsol inverter", completed: "November 2026", scene: "home" },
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
