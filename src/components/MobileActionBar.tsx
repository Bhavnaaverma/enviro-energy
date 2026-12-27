import { company, telHref } from "@/content/company";
import { WhatsAppButton } from "./Button";
import { Icon } from "./Icon";

export function MobileActionBar() {
  return (
    <div role="region" aria-label="Quick contact" className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-4 py-3 lg:hidden">
      <a href={telHref(company.whatsapp)} className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-full border border-line-input font-semibold text-forest">
        <Icon name="phone" />
        Call
      </a>
      <WhatsAppButton message="Hi, I'd like to know more about Enviro Energy." page="Mobile quick contact" className="flex-[1.6]">WhatsApp</WhatsAppButton>
    </div>
  );
}
