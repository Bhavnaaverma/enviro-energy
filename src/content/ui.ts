import { company } from "./company";
import type { Lang } from "./lang";

const states = `${company.states.slice(0, -1).join(", ")} and ${company.states.at(-1)}`;

/** Text used on every page: header, footer and the mobile contact bar. */
export const ui = {
  en: {
    home: "/", homeLabel: "Enviro Energy home", mainMenu: "Main", language: "Language", openMenu: "Open menu", closeMenu: "Close menu",
    whatsapp: "WhatsApp us", call: "Call", quickContact: "Quick contact", contact: "Contact",
    hello: "Hi, I'd like to know more about Enviro Energy.",
    tagline: company.tagline as string,
    vendor: `Registered PM Surya Ghar vendor in ${states}.`,
    source: "",
  },
  hi: {
    home: "/hi/", homeLabel: "Enviro Energy होमपेज", mainMenu: "मुख्य मेन्यू", language: "भाषा", openMenu: "मेन्यू खोलें", closeMenu: "मेन्यू बंद करें",
    whatsapp: "WhatsApp करें", call: "कॉल करें", quickContact: "तुरंत संपर्क", contact: "संपर्क",
    hello: "नमस्ते, मुझे Enviro Energy के बारे में जानकारी चाहिए।",
    tagline: "स्वच्छ ऊर्जा। बेहतर भविष्य।",
    vendor: "दिल्ली, हरियाणा, उत्तर प्रदेश, राजस्थान और चंडीगढ़ में PM सूर्य घर योजना के पंजीकृत वेंडर।",
    source: ", Hindi", // added to the page name in WhatsApp messages
  },
} satisfies Record<Lang, Record<string, string>>;

// Hindi for the English labels in routes.ts.
const labels: Record<string, string> = {
  "Solar": "सोलर", "Solar Panels": "सोलर पैनल", "EV Charging": "EV चार्जिंग", "Projects": "प्रोजेक्ट", "About": "हमारे बारे में",
  "Services": "सेवाएं", "Company": "कंपनी", "Home rooftop solar": "घर के लिए रूफटॉप सोलर", "Commercial and industrial solar": "व्यापार और उद्योग के लिए सोलर",
  "PM Surya Ghar": "PM सूर्य घर", "Panels and inverters": "पैनल और इन्वर्टर", "Avaada solar panels": "Avaada सोलर पैनल", "EV charging": "EV चार्जिंग",
  "Partners": "पार्टनर", "Insights": "जानकारी", "Careers": "करियर", "Contact": "संपर्क", "Privacy": "प्राइवेसी", "Terms": "नियम और शर्तें",
};
export const navLabel = (label: string, lang: Lang) => (lang === "hi" ? labels[label] ?? label : label);
