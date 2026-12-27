import localFont from "next/font/local";

export const lexend = localFont({
  src: "../../node_modules/@fontsource/lexend-deca/files/lexend-deca-latin-600-normal.woff2",
  weight: "600",
  variable: "--font-lexend",
});

export const mukta = localFont({
  src: "../../node_modules/@fontsource/mukta/files/mukta-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-mukta",
});

// Bold body text is minor, so it is not preloaded.
export const muktaBold = localFont({
  src: "../../node_modules/@fontsource/mukta/files/mukta-latin-600-normal.woff2",
  weight: "600",
  variable: "--font-mukta-bold",
  preload: false,
});

// The Latin files have no rupee sign, so take just that character from the extended file.
export const rupee = localFont({
  src: "../../node_modules/@fontsource/lexend-deca/files/lexend-deca-latin-ext-600-normal.woff2",
  weight: "600",
  variable: "--font-rupee",
  preload: false,
  adjustFontFallback: false,
  declarations: [{ prop: "unicode-range", value: "U+20B9" }],
});
