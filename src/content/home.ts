import { company } from "./company";

export const steps = [
  { title: "Message us", text: "Send your city and a recent electricity bill on WhatsApp. We reply as soon as possible." },
  { title: "Site survey", text: "We check your roof, shading, load and past bills to size the right system." },
  { title: "Design and quote", text: "You get a clear proposal with panel and inverter brands, cost, subsidy and expected savings." },
  { title: "Installation", text: "Our team installs, wires and tests the plant to safety standards." },
  { title: "Switch-on", text: "We follow up until your net meter is live, then stay on for cleaning, checks and repairs." },
];

export const homeFaqs = [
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
];
