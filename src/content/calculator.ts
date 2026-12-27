import type { CustomerType } from "@/lib/calculator";
import type { Lang } from "./lang";

type CalculatorText = {
  title: string; customerType: string; home: string; business: string; bill: string;
  assumptions: (tariff: number, units: number, cost: string) => string;
  system: string; roof: string; roofValue: (area: string) => string; cost: string; subsidy: string; net: string; saving: string; savingValue: (amount: string) => string;
  payback: (years: string) => string; life: string; cta: string;
  message: (type: CustomerType, bill: string, kw: number) => string;
};

export const calculatorText: Record<Lang, CalculatorText> = {
  en: {
    title: "What would solar save you?", customerType: "Customer type", home: "Home", business: "Business or factory", bill: "Your average monthly electricity bill",
    assumptions: (tariff, units, cost) => `Estimate only. It assumes ₹${tariff} per unit, ${units} units a month per kW and ${cost} per kW installed. Fixed charges, your tariff, roof and equipment change the result, and the subsidy depends on scheme approval.`,
    system: "Suggested system", roof: "Shade-free roof needed", roofValue: (area) => `about ${area} sq ft`, cost: "Estimated cost", subsidy: "PM Surya Ghar subsidy, if eligible", net: "Estimated cost to you", saving: "Yearly bill saving", savingValue: (amount) => `up to ${amount}`,
    payback: (years) => `Pays for itself in about ${years} years`, life: "Shown against a typical 25-year panel life.", cta: "Get an exact quote",
    message: (type, bill, kw) => `Hi, my ${type} electricity bill is about ${bill} a month. The calculator suggests ${kw} kW. Please share an exact quote.`,
  },
  hi: {
    title: "सोलर से आपकी कितनी बचत होगी?", customerType: "ग्राहक का प्रकार", home: "घर", business: "व्यापार या फैक्ट्री", bill: "आपका औसत मासिक बिजली बिल",
    assumptions: (tariff, units, cost) => `यह केवल अनुमान है। इसमें ₹${tariff} प्रति यूनिट, हर kW पर महीने में ${units} यूनिट और ${cost} प्रति kW की लागत मानी गई है। फिक्स्ड चार्ज, आपका टैरिफ, छत और उपकरण से नतीजा बदलता है, और सब्सिडी योजना की मंज़ूरी पर निर्भर है।`,
    system: "सुझाया गया सिस्टम", roof: "बिना छाया वाली छत", roofValue: (area) => `लगभग ${area} वर्ग फुट`, cost: "अनुमानित लागत", subsidy: "PM सूर्य घर सब्सिडी, अगर पात्र हों", net: "आपकी अनुमानित लागत", saving: "बिल में सालाना बचत", savingValue: (amount) => `${amount} तक`,
    payback: (years) => `लगभग ${years} साल में लागत वसूल`, life: "पैनल की सामान्य 25 साल की उम्र की तुलना में।", cta: "सही कोटेशन पाएं",
    message: (type, bill, kw) => `नमस्ते, मेरे ${type === "home" ? "घर" : "व्यापार"} का बिजली बिल लगभग ${bill} महीना है। कैलकुलेटर ${kw} kW सुझाता है। कृपया सही कोटेशन भेजें।`,
  },
};
