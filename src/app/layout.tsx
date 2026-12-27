import type { Metadata, Viewport } from "next";
import "./globals.css";
import { hindi, hindiBold, lexend, mukta, muktaBold, rupee } from "./fonts";
import { company, isProduction } from "@/content/company";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileActionBar } from "@/components/MobileActionBar";

export const metadata: Metadata = {
  metadataBase: new URL(company.url),
  title: { default: `${company.name} | ${company.tagline}`, template: `%s | ${company.name}` },
  // Staging builds must never be indexed.
  robots: isProduction ? undefined : { index: false, follow: false },
  openGraph: { siteName: company.name, locale: "en_IN", type: "website" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#0B4F2A" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${lexend.variable} ${mukta.variable} ${muktaBold.variable} ${rupee.variable} ${hindi.variable} ${hindiBold.variable}`} suppressHydrationWarning>
      <body className="pb-[76px] lg:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-6 focus:py-3">
          Skip to content
        </a>
        <Header />
        <main id="main" className="pt-(--header)">{children}</main>
        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
