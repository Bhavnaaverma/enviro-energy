import Link from "next/link";
import { WhatsAppButton } from "./Button";
import { Logo } from "./Logo";
import { MobileMenu, NavLinks } from "./Nav";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="shell flex h-[76px] items-center justify-between gap-6">
        <Link href="/" aria-label="Enviro Energy home"><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex"><NavLinks /></nav>
        <div className="hidden lg:block"><WhatsAppButton message="Hi, I'd like to know more about Enviro Energy." page="Website menu" /></div>
        <MobileMenu />
      </div>
    </header>
  );
}
