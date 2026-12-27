import type { IconName } from "@/components/Icon";
import type { BrandText } from "@/components/BrandMarquee";
import { company } from "./company";
import type { Lang } from "./lang";

type Titled = { title: string; text: string };
type HomeText = {
  meta: { title: string; description: string };
  hero: { line1: string; line2: string; lead: string; projects: string };
  proof: (Titled & { icon: IconName })[];
  services: { title: string; lead: string; more: string; solar: Titled; panels: Titled; ev: Titled; note: string };
  brands: BrandText;
  projects: { title: string; all: string; recent: string; panels: string; inverter: string; partner: (total: string, name: string) => string };
  journey: { title: string; lead: string; youGet: string; message: string };
  steps: (Titled & { icon: IconName; result: string })[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  closing: { title: string; text: string; message: string };
  /** Translations of the place names, titles and dates in projects.ts. */
  terms: Record<string, string>;
};

const en: HomeText = {
  meta: {
    title: "Solar Company in Delhi NCR for Homes and Industry | Enviro Energy",
    description: "Rooftop solar for homes from 3 kW and for factories, solar panel supply and EV charging sites. Registered PM Surya Ghar vendor and Avaada Authorised Seller.",
  },
  hero: {
    line1: "Clean Energy.",
    line2: "Better Future.",
    lead: "Rooftop solar for homes and factories, solar panels for dealers, and EV charging sites. From Delhi, across North India.",
    projects: "See our completed projects",
  },
  proof: [
    { icon: "shield", title: "Registered PM Surya Ghar vendor", text: "Delhi, Haryana, UP, Rajasthan and Chandigarh" },
    { icon: "panel", title: "Avaada Authorised Seller", text: "720 Wp TOPCon solar panels" },
    { icon: "sun", title: "10+ MW delivered", text: "Including projects by our execution partner" },
  ],
  services: {
    title: "Clean energy, three ways",
    lead: "Enviro Energy Limited is a solar company in Pitampura, New Delhi. We design and install solar for homes from 3 kW, factories and schools, supply solar panels and inverters to dealers and installers, and develop EV charging sites with landowners on a revenue-sharing model.",
    more: "Learn more",
    solar: { title: "Solar installation", text: "Design, supply, installation and commissioning for homes, factories, schools and offices, with net metering and maintenance." },
    panels: { title: "Panel and inverter supply", text: "Avaada 720 Wp panels as an Authorised Seller, plus other panel and inverter brands for dealers and installers." },
    ev: { title: "EV charging", text: "Sites in development. Host a charging station on your land and share the revenue." },
    note: "Images are representative and do not show Enviro Energy sites.",
  },
  brands: {
    title: "Brands in our projects",
    lead: "Panels and inverters we have installed. Looking for another brand? Ask us.",
    pause: "Pause the moving brand list",
  },
  projects: {
    title: "Projects we have completed",
    all: "All projects",
    recent: "Recent projects in detail",
    panels: "Panels",
    inverter: "Inverter",
    partner: (total, name) => `A further ${total} across seven projects was executed by our partner, ${name}.`,
  },
  journey: {
    title: "From first message to switch-on",
    lead: "Five clear steps. One WhatsApp message starts the first.",
    youGet: "You get",
    message: "Hi, I'd like to start with solar. I'll share my city and electricity bill here.",
  },
  steps: [
    { icon: "whatsapp", title: "Message us", text: "Send your city and a recent electricity bill on WhatsApp.", result: "A reply as soon as possible" },
    { icon: "clipboard", title: "Site survey", text: "We check your roof, shading, load and past bills.", result: "The right system size" },
    { icon: "quote", title: "Design and quote", text: "We set out the panel and inverter brands, cost, subsidy and expected savings.", result: "A clear proposal" },
    { icon: "wrench", title: "Installation", text: "Our team installs, wires and tests the plant to safety standards.", result: "A tested solar plant" },
    { icon: "power", title: "Switch-on", text: "We follow up until your net meter is live, then stay on for cleaning, checks and repairs.", result: "Solar power and ongoing care" },
  ],
  faqTitle: "Questions people ask us",
  faqs: [
    {
      q: "Who can get the PM Surya Ghar subsidy?",
      a: `Households that own a home with a roof suitable for solar and have a valid electricity connection. A household that has already taken a rooftop solar subsidy cannot claim again. We are a registered vendor in ${company.states.slice(0, -1).join(", ")} and ${company.states.at(-1)}.`,
    },
    {
      q: "What is the smallest system you install?",
      a: "We take on projects from 3 kW, which suits many homes. We also build larger plants for factories, schools and other businesses.",
    },
    {
      q: "How much roof space do I need?",
      a: "Plan for roughly 100 sq ft of shade-free roof per kW, so about 300 sq ft for a 3 kW system. The exact figure depends on panel size, roof shape and shading, which we measure during the site survey.",
    },
    {
      q: "Do you handle net metering?",
      a: "Yes. We prepare the documents and follow up with your electricity distribution company until the net meter is installed.",
    },
    {
      q: "I'm a dealer or installer. How do I get panel prices and stock?",
      a: "Send your firm name, city, and the brands and quantity you need on WhatsApp. We are an Authorised Seller for Avaada and also supply other panel and inverter brands. Please confirm current stock before ordering.",
    },
  ],
  closing: {
    title: "Send us your electricity bill. We'll suggest the right system.",
    text: `Message ${company.whatsapp} on WhatsApp and we'll reply as soon as possible.`,
    message: "Hi, I'd like a solar quote. I'll share my electricity bill here.",
  },
  terms: {},
};

const hi: HomeText = {
  meta: {
    title: "दिल्ली NCR में घर और उद्योग के लिए सोलर कंपनी | Enviro Energy",
    description: "घरों के लिए 3 kW से और फैक्ट्रियों के लिए रूफटॉप सोलर, सोलर पैनल सप्लाई और EV चार्जिंग साइटें। PM सूर्य घर के पंजीकृत वेंडर और Avaada के अधिकृत विक्रेता।",
  },
  hero: {
    line1: "स्वच्छ ऊर्जा।",
    line2: "बेहतर भविष्य।",
    lead: "घरों और फैक्ट्रियों के लिए रूफटॉप सोलर, डीलरों के लिए सोलर पैनल और EV चार्जिंग साइटें। दिल्ली से पूरे उत्तर भारत तक।",
    projects: "हमारे पूरे किए गए प्रोजेक्ट देखें",
  },
  proof: [
    { icon: "shield", title: "PM सूर्य घर के पंजीकृत वेंडर", text: "दिल्ली, हरियाणा, उत्तर प्रदेश, राजस्थान और चंडीगढ़" },
    { icon: "panel", title: "Avaada के अधिकृत विक्रेता", text: "720 Wp TOPCon सोलर पैनल" },
    { icon: "sun", title: "10+ MW का काम पूरा", text: "हमारे एग्ज़ीक्यूशन पार्टनर के प्रोजेक्ट सहित" },
  ],
  services: {
    title: "स्वच्छ ऊर्जा, तीन तरीकों से",
    lead: "Enviro Energy Limited पीतमपुरा, नई दिल्ली की सोलर कंपनी है। हम 3 kW से घरों, फैक्ट्रियों और स्कूलों के लिए सोलर डिज़ाइन करके लगाते हैं, डीलरों और इंस्टॉलरों को सोलर पैनल और इन्वर्टर सप्लाई करते हैं, और ज़मीन मालिकों के साथ कमाई में हिस्सेदारी पर EV चार्जिंग साइटें तैयार करते हैं।",
    more: "और जानें",
    solar: { title: "सोलर इंस्टॉलेशन", text: "घर, फैक्ट्री, स्कूल और ऑफिस के लिए डिज़ाइन, सप्लाई, इंस्टॉलेशन और प्लांट चालू करना, नेट मीटरिंग और रखरखाव के साथ।" },
    panels: { title: "पैनल और इन्वर्टर सप्लाई", text: "अधिकृत विक्रेता के रूप में Avaada 720 Wp पैनल, और डीलरों व इंस्टॉलरों के लिए दूसरे ब्रांड के पैनल और इन्वर्टर।" },
    ev: { title: "EV चार्जिंग", text: "साइटें अभी तैयार हो रही हैं। अपनी ज़मीन पर चार्जिंग स्टेशन लगवाएं और कमाई में हिस्सा पाएं।" },
    note: "तस्वीरें केवल उदाहरण के लिए हैं, ये Enviro Energy की साइटें नहीं हैं।",
  },
  brands: {
    title: "हमारे प्रोजेक्ट में लगे ब्रांड",
    lead: "ये पैनल और इन्वर्टर हम लगा चुके हैं। कोई और ब्रांड चाहिए? हमसे पूछें।",
    pause: "चलती ब्रांड सूची रोकें",
  },
  projects: {
    title: "हमारे पूरे किए गए प्रोजेक्ट",
    all: "सभी प्रोजेक्ट",
    recent: "हाल के प्रोजेक्ट की जानकारी",
    panels: "पैनल",
    inverter: "इन्वर्टर",
    partner: (total, name) => `इसके अलावा सात प्रोजेक्ट में ${total} का काम हमारे पार्टनर ${name} ने किया है।`,
  },
  journey: {
    title: "पहले मैसेज से सोलर चालू होने तक",
    lead: "पांच आसान चरण। पहला चरण एक WhatsApp मैसेज से शुरू होता है।",
    youGet: "आपको मिलेगा",
    message: "नमस्ते, मुझे सोलर लगवाना है। मैं अपना शहर और बिजली बिल यहां भेज रहा/रही हूं।",
  },
  steps: [
    { icon: "whatsapp", title: "मैसेज करें", text: "WhatsApp पर अपना शहर और हाल का बिजली बिल भेजें।", result: "जल्द से जल्द जवाब" },
    { icon: "clipboard", title: "साइट सर्वे", text: "हम आपकी छत, छाया, लोड और पुराने बिल देखते हैं।", result: "सही साइज़ का सिस्टम" },
    { icon: "quote", title: "डिज़ाइन और कोटेशन", text: "हम पैनल और इन्वर्टर के ब्रांड, लागत, सब्सिडी और अनुमानित बचत बताते हैं।", result: "साफ़ प्रस्ताव" },
    { icon: "wrench", title: "इंस्टॉलेशन", text: "हमारी टीम सुरक्षा मानकों के अनुसार प्लांट लगाती है, वायरिंग करती है और जांचती है।", result: "जांचा हुआ सोलर प्लांट" },
    { icon: "power", title: "सोलर चालू", text: "नेट मीटर चालू होने तक हम फॉलो-अप करते हैं, और उसके बाद सफाई, जांच और मरम्मत में साथ रहते हैं।", result: "सोलर बिजली और आगे भी देखभाल" },
  ],
  faqTitle: "लोग हमसे ये सवाल पूछते हैं",
  faqs: [
    { q: "PM सूर्य घर सब्सिडी किसे मिल सकती है?", a: "ऐसे परिवार जिनका अपना घर है, छत सोलर के लिए ठीक है और बिजली का वैध कनेक्शन है। जो परिवार पहले रूफटॉप सोलर सब्सिडी ले चुका है, वह दोबारा नहीं ले सकता। हम दिल्ली, हरियाणा, उत्तर प्रदेश, राजस्थान और चंडीगढ़ में पंजीकृत वेंडर हैं।" },
    { q: "आप सबसे छोटा सिस्टम कितने का लगाते हैं?", a: "हम 3 kW से प्रोजेक्ट लेते हैं, जो कई घरों के लिए ठीक रहता है। हम फैक्ट्री, स्कूल और दूसरे व्यापारों के लिए बड़े प्लांट भी लगाते हैं।" },
    { q: "मुझे छत पर कितनी जगह चाहिए?", a: "हर kW के लिए लगभग 100 वर्ग फुट बिना छाया वाली छत मानें, यानी 3 kW सिस्टम के लिए करीब 300 वर्ग फुट। सही आंकड़ा पैनल के आकार, छत की बनावट और छाया पर निर्भर करता है, जिसे हम साइट सर्वे में नापते हैं।" },
    { q: "क्या आप नेट मीटरिंग का काम भी करते हैं?", a: "हां। हम कागज़ात तैयार करते हैं और नेट मीटर लगने तक आपकी बिजली वितरण कंपनी के साथ फॉलो-अप करते हैं।" },
    { q: "मैं डीलर या इंस्टॉलर हूं। पैनल के दाम और स्टॉक कैसे पता करूं?", a: "अपनी फर्म का नाम, शहर, और ज़रूरी ब्रांड व मात्रा WhatsApp पर भेजें। हम Avaada के अधिकृत विक्रेता हैं और दूसरे ब्रांड के पैनल व इन्वर्टर भी सप्लाई करते हैं। ऑर्डर करने से पहले मौजूदा स्टॉक की पुष्टि ज़रूर करें।" },
  ],
  closing: {
    title: "अपना बिजली बिल भेजें। हम सही सिस्टम बताएंगे।",
    text: `${company.whatsapp} पर WhatsApp करें, हम जल्द से जल्द जवाब देंगे।`,
    message: "नमस्ते, मुझे सोलर का कोटेशन चाहिए। मैं अपना बिजली बिल यहां भेज रहा/रही हूं।",
  },
  terms: {
    "Our first commercial plant": "हमारा पहला कमर्शियल प्लांट", "School solar plant": "स्कूल सोलर प्लांट", "Rooftop plant": "रूफटॉप प्लांट",
    "Solar plant": "सोलर प्लांट", "Industrial": "औद्योगिक", "Commercial rooftop": "कमर्शियल रूफटॉप",
    "Hapur, Uttar Pradesh": "हापुड़, उत्तर प्रदेश", "Mahendragarh, Haryana": "महेंद्रगढ़, हरियाणा", "Hisar, Haryana": "हिसार, हरियाणा",
    "Rajdhani Enclave, Pitampura, Delhi": "राजधानी एन्क्लेव, पीतमपुरा, दिल्ली", "Pitampura, Delhi": "पीतमपुरा, दिल्ली",
    "Uttarakhand": "उत्तराखंड", "Punjab": "पंजाब", "Haryana": "हरियाणा", "Uttar Pradesh": "उत्तर प्रदेश", "Delhi NCR": "दिल्ली NCR",
    "December 2026": "दिसंबर 2026", "November 2026": "नवंबर 2026",
  },
};

export const home: Record<Lang, HomeText> = { en, hi };
