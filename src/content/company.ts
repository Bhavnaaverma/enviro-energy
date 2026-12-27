export const company = {
  name: "Enviro Energy",
  legalName: "Enviro Energy Limited",
  tagline: "Clean Energy. Better Future.",
  url: "https://www.enviroenergy.in",
  email: "contactus@enviroenergy.in",
  whatsapp: "9891440091",
  phones: ["9891440091", "9811134043"],
  address: {
    street: "313, Plot No. 11, KP Block Commercial Complex, Pitampura",
    city: "New Delhi",
    postcode: "110034",
  },
  // States where the company is a registered PM Surya Ghar vendor.
  states: ["Delhi", "Haryana", "Uttar Pradesh", "Rajasthan", "Chandigarh"],
} as const;

export const telHref = (number: string) => `tel:+91${number}`;

export const whatsappHref = (message: string) =>
  `https://wa.me/91${company.whatsapp}?text=${encodeURIComponent(message)}`;

export const isProduction = process.env.NEXT_PUBLIC_SITE_ENV === "production";
