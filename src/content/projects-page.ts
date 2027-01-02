import type { Lang } from "./lang";

type ProjectsText = {
  meta: { title: string; description: string };
  title: string; lead: string; large: string; recent: string;
  partnerTitle: string; partnerLead: string; client: string; scope: string; size: string;
  installation: string; fullEpc: string; partnerNote: string;
  home: string; projects: string; place: string; type: string; completed: string; others: string;
  heading: (size: string, type: string, place: string) => string;
  summary: (p: { size: string; type: string; place: string; completed?: string; panels: string; inverter: string }) => string;
  ask: string; cta: string; message: string; similar: (size: string, place: string) => string;
};

export const projectsText: Record<Lang, ProjectsText> = {
  en: {
    meta: { title: "Solar Projects in Delhi, Haryana and North India", description: "Solar plants completed by Enviro Energy from 7 kW to 5 MW, with size, place, panels and inverter for each recent project, and our partner's work listed separately." },
    title: "Our solar projects",
    lead: "Enviro Energy has completed solar plants from 7 kW to 5 MW across North India, including industrial and commercial sites and a school. Our recent projects are listed with their size, place, panels and inverter. Work by our execution partner, Kadian Infrastructure Pvt Ltd, is shown separately.",
    large: "Large plants", recent: "Recent projects",
    partnerTitle: "Projects by our execution partner",
    partnerLead: "Kadian Infrastructure Pvt Ltd executed these seven projects, 5.25 MW in total. They are its work, not Enviro Energy's.",
    client: "Project", scope: "Work done", size: "Size",
    installation: "Installation and commissioning", fullEpc: "Complete EPC: design, supply, installation, testing, commissioning and net metering. Cold storage plant, completed 20 December 2021",
    partnerNote: "The installation and commissioning work was on projects undertaken by Evolve Green Energies Pvt Ltd. Certificates are available on request.",
    home: "Home", projects: "Projects", place: "Place", type: "Type", completed: "Completed", others: "More projects",
    heading: (size, type, place) => `${size} ${type} in ${place}`,
    summary: (p) => `Enviro Energy completed this ${p.size} ${p.type} in ${p.place}${p.completed ? ` in ${p.completed}` : ""}. The panels are ${p.panels} and the inverter is ${p.inverter}.`,
    ask: "Planning something similar? Send us your city and electricity bill.", cta: "WhatsApp us",
    message: "Hi, I saw your projects and I'd like to discuss solar for my site.",
    similar: (size, place) => `Hi, I saw your ${size} project in ${place}. I'd like something similar.`,
  },
  hi: {
    meta: { title: "दिल्ली, हरियाणा और उत्तर भारत में सोलर प्रोजेक्ट", description: "Enviro Energy के 7 kW से 5 MW तक के सोलर प्लांट। हर हाल के प्रोजेक्ट का साइज़, जगह, पैनल और इन्वर्टर, और हमारे पार्टनर का काम अलग से।" },
    title: "हमारे सोलर प्रोजेक्ट",
    lead: "Enviro Energy ने पूरे उत्तर भारत में 7 kW से 5 MW तक के सोलर प्लांट पूरे किए हैं, जिनमें औद्योगिक और कमर्शियल साइटें और एक स्कूल शामिल हैं। हाल के प्रोजेक्ट का साइज़, जगह, पैनल और इन्वर्टर नीचे दिया है। हमारे एग्ज़ीक्यूशन पार्टनर Kadian Infrastructure Pvt Ltd का काम अलग से दिखाया गया है।",
    large: "बड़े प्लांट", recent: "हाल के प्रोजेक्ट",
    partnerTitle: "हमारे एग्ज़ीक्यूशन पार्टनर के प्रोजेक्ट",
    partnerLead: "ये सात प्रोजेक्ट, कुल 5.25 MW, Kadian Infrastructure Pvt Ltd ने पूरे किए हैं। यह उनका काम है, Enviro Energy का नहीं।",
    client: "प्रोजेक्ट", scope: "किया गया काम", size: "साइज़",
    installation: "इंस्टॉलेशन और कमीशनिंग", fullEpc: "पूरा EPC: डिज़ाइन, सप्लाई, इंस्टॉलेशन, टेस्टिंग, कमीशनिंग और नेट मीटरिंग। कोल्ड स्टोरेज प्लांट, 20 दिसंबर 2021 को पूरा",
    partnerNote: "इंस्टॉलेशन और कमीशनिंग का काम Evolve Green Energies Pvt Ltd के प्रोजेक्ट पर किया गया। सर्टिफिकेट मांगने पर उपलब्ध हैं।",
    home: "होम", projects: "प्रोजेक्ट", place: "जगह", type: "प्रकार", completed: "पूरा हुआ", others: "और प्रोजेक्ट",
    heading: (size, type, place) => `${place} में ${size} का ${type}`,
    summary: (p) => `Enviro Energy ने ${p.place} में ${p.size} का यह ${p.type}${p.completed ? ` ${p.completed} में` : ""} पूरा किया। पैनल ${p.panels} के हैं और इन्वर्टर ${p.inverter} का है।`,
    ask: "ऐसा ही कुछ लगवाना है? अपना शहर और बिजली बिल भेजें।", cta: "WhatsApp करें",
    message: "नमस्ते, मैंने आपके प्रोजेक्ट देखे। मुझे अपनी साइट के लिए सोलर पर बात करनी है।",
    similar: (size, place) => `नमस्ते, मैंने ${place} का आपका ${size} प्रोजेक्ट देखा। मुझे ऐसा ही सोलर लगवाना है।`,
  },
};
