"use client";

import { usePathname } from "next/navigation";
import { company, telHref } from "@/content/company";
import { htmlLang, langOf } from "@/content/lang";
import { ui } from "@/content/ui";
import { WhatsAppButton } from "./Button";
import { Icon } from "./Icon";

export function MobileActionBar() {
  const lang = langOf(usePathname());
  const t = ui[lang];
  return (
    <div role="region" lang={htmlLang[lang]} aria-label={t.quickContact} className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-white px-4 py-3 lg:hidden">
      <a href={telHref(company.whatsapp)} className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2.5 rounded-full border border-line-input font-semibold text-forest">
        <Icon name="phone" />
        {t.call}
      </a>
      <WhatsAppButton message={t.hello} page={`Mobile quick contact${t.source}`} className="flex-[1.6]">WhatsApp</WhatsAppButton>
    </div>
  );
}
