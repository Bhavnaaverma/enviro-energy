import type { IconName } from "@/components/Icon";

export type NeedId = "home" | "business" | "panels" | "ev";

/** The four choices in the hero. Each lights an object in the scene and sets the short text and the WhatsApp message. The first is the default. */
export const needs: { id: NeedId; label: string; icon: IconName; text: string; cta: string; message: string }[] = [
  { id: "business", label: "My business", icon: "factory", text: "Solar plants for factories, schools and offices, from design to switch-on.", cta: "WhatsApp for business solar", message: "Hi, I'd like solar for my business. Please guide me." },
  { id: "home", label: "My home", icon: "home", text: "Rooftop solar from 3 kW, with help on the PM Surya Ghar subsidy and net metering.", cta: "WhatsApp for home solar", message: "Hi, I'd like solar for my home. Please guide me." },
  { id: "panels", label: "Solar panels", icon: "panel", text: "Avaada 720 Wp panels from an Authorised Seller, plus other panel and inverter brands.", cta: "WhatsApp for panel prices", message: "Hi, I'd like prices and current stock for solar panels." },
  { id: "ev", label: "EV charging", icon: "ev", text: "Our sites are in development. Offer your land for a charging station and share the revenue.", cta: "WhatsApp for EV charging", message: "Hi, I'd like to discuss an EV charging station on my land." },
];
