import { ButtonLink, WhatsAppButton } from "@/components/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell section-y">
      <h1 className="text-display">Page not found</h1>
      <p className="mt-5 max-w-[50ch] text-lead text-ink-muted">The link may be old or mistyped. Go to the homepage, or message us and we&apos;ll point you to the right place.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <WhatsAppButton message="Hi, I couldn't find a page on your website." page="Page not found" />
        <ButtonLink href="/" look="outline">Go to homepage</ButtonLink>
      </div>
    </div>
  );
}
