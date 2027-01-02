export type Lang = "en" | "hi";

export const htmlLang: Record<Lang, string> = { en: "en-IN", hi: "hi-IN" };

/** English pages that also exist in Hindi, at the same address under /hi/. Add a page here once it is translated. */
export const isTranslated = (english: string) => english === "/" || english.startsWith("/projects/");

export const langOf = (path: string): Lang => (/^\/hi(\/|$)/.test(path) ? "hi" : "en");

/** The same page in the other language, or that language's homepage if it is not translated yet. */
export function switchTo(lang: Lang, path: string) {
  const english = path.replace(/^\/hi(?=\/|$)/, "") || "/";
  if (lang === "en") return english;
  return isTranslated(english) ? `/hi${english}` : "/hi/";
}

/** The Hindi address of an English page, or the English page while there is no translation. */
export const localHref = (english: string, lang: Lang) => (lang === "hi" && isTranslated(english) ? `/hi${english}` : english);

/** Canonical and hreflang links for a page that exists in both languages. */
export const alternates = (lang: Lang, english: string) => ({
  canonical: lang === "hi" ? `/hi${english}` : english,
  languages: { "en-IN": english, "hi-IN": `/hi${english}`, "x-default": english },
});
