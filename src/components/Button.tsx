import Link from "next/link";
import { whatsappHref } from "@/content/company";
import { Icon } from "./Icon";

const base =
  "inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-full px-7 py-2 text-center font-semibold no-underline transition-colors duration-300";
const styles = {
  primary: "bg-forest text-white hover:bg-forest-dark",
  accent: "bg-lime text-ink hover:bg-white",
  outline: "border border-line-input text-forest hover:border-forest hover:bg-mist",
  outlineDark: "border border-white/60 text-white hover:bg-white hover:text-forest",
};
export type ButtonStyle = keyof typeof styles;

export function ButtonLink({ href, look = "primary", className = "", children }: { href: string; look?: ButtonStyle; className?: string; children: React.ReactNode }) {
  return <Link href={href} className={`${base} ${styles[look]} ${className}`}>{children}</Link>;
}

/** Main call to action. `page` is added to the message so each lead shows its source. */
export function WhatsAppButton({ message, page, look = "primary", className = "", children = "WhatsApp us" }: { message: string; page: string; look?: ButtonStyle; className?: string; children?: React.ReactNode }) {
  return (
    <a href={whatsappHref(`${message} (${page})`)} target="_blank" rel="noopener" className={`${base} ${styles[look]} ${className}`}>
      <Icon name="whatsapp" size={22} />
      {children}
    </a>
  );
}
