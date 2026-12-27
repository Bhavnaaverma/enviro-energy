import type { IconName } from "@/components/Icon";
import type { Lang } from "./lang";

export type NeedId = "home" | "business" | "panels" | "ev";

/** The four choices in the hero. Each lights an object in the scene and sets the short text and the WhatsApp message. The first is the default. */
type Need = { id: NeedId; label: string; icon: IconName; text: string; cta: string; message: string };
export const needs: Record<Lang, Need[]> = {
  en: [
    { id: "business", label: "My business", icon: "factory", text: "Solar plants for factories, schools and offices, from design to switch-on.", cta: "WhatsApp for business solar", message: "Hi, I'd like solar for my business. Please guide me." },
    { id: "home", label: "My home", icon: "home", text: "Rooftop solar from 3 kW, with help on the PM Surya Ghar subsidy and net metering.", cta: "WhatsApp for home solar", message: "Hi, I'd like solar for my home. Please guide me." },
    { id: "panels", label: "Solar panels", icon: "panel", text: "Avaada 720 Wp panels from an Authorised Seller, plus other panel and inverter brands.", cta: "WhatsApp for panel prices", message: "Hi, I'd like prices and current stock for solar panels." },
    { id: "ev", label: "EV charging", icon: "ev", text: "Our sites are in development. Offer your land for a charging station and share the revenue.", cta: "WhatsApp for EV charging", message: "Hi, I'd like to discuss an EV charging station on my land." },
  ],
  hi: [
    { id: "business", label: "मेरा व्यापार", icon: "factory", text: "फैक्ट्री, स्कूल और ऑफिस के लिए सोलर प्लांट, डिज़ाइन से चालू होने तक।", cta: "व्यापार के लिए WhatsApp करें", message: "नमस्ते, मुझे अपने व्यापार के लिए सोलर लगवाना है। कृपया जानकारी दें।" },
    { id: "home", label: "मेरा घर", icon: "home", text: "3 kW से रूफटॉप सोलर, PM सूर्य घर सब्सिडी और नेट मीटरिंग में मदद के साथ।", cta: "घर के लिए WhatsApp करें", message: "नमस्ते, मुझे अपने घर के लिए सोलर लगवाना है। कृपया जानकारी दें।" },
    { id: "panels", label: "सोलर पैनल", icon: "panel", text: "अधिकृत विक्रेता से Avaada 720 Wp पैनल, साथ में दूसरे ब्रांड के पैनल और इन्वर्टर।", cta: "पैनल के दाम पूछें", message: "नमस्ते, मुझे सोलर पैनल के दाम और मौजूदा स्टॉक की जानकारी चाहिए।" },
    { id: "ev", label: "EV चार्जिंग", icon: "ev", text: "हमारी साइटें अभी तैयार हो रही हैं। चार्जिंग स्टेशन के लिए अपनी ज़मीन दें और कमाई में हिस्सा पाएं।", cta: "EV चार्जिंग के लिए WhatsApp करें", message: "नमस्ते, मुझे अपनी ज़मीन पर EV चार्जिंग स्टेशन के बारे में बात करनी है।" },
  ],
};
