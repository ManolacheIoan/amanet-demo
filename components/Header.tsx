"use client";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X, Scale } from "lucide-react";
import { nav, site } from "@/content/site";
import { BASE } from "@/lib";
import { Wordmark } from "./Monogram";

export function DemoBand() {
  return (
    <div className="relative z-50 bg-bordo px-4 py-2 text-center text-[.8rem] font-semibold tracking-wide text-ivoire">
      Site demonstrativ realizat de Manotek — firmă fictivă
    </div>
  );
}

/** Pe subpagini, ancorele trimit spre prima pagină. */
const href = (h: string, home: boolean) => (home ? h : `${BASE}/${h}`);

export function Header({ home = true }: { home?: boolean }) {
  const [small, setSmall] = useState(false);
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const on = () => setSmall(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const close = () => menu.current?.removeAttribute("open");
  return (
    <header className={`sticky top-0 z-40 border-b transition-[background,border-color,backdrop-filter] duration-500 ${small ? "border-aur/20 bg-carbon/85 backdrop-blur-md" : "border-transparent bg-carbon/40"}`}>
      <div className={`bar mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:px-8 ${small ? "h-16" : "h-20 md:h-24"}`}>
        <a href={home ? "#top" : `${BASE}/`} aria-label="Aurum Amanet — prima pagină" className="shrink-0"><Wordmark compact={small} /></a>
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-[.88rem] font-medium text-fum">
            {nav.map((n) => (
              <li key={n.href}><a href={href(n.href, home)} className="relative py-2 transition hover:text-aur-deschis after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-aur after:transition-transform after:duration-500 hover:after:scale-x-100">{n.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-3">
          <a href={site.telefon.href} className="btn btn-linie hidden !min-h-11 !px-4 whitespace-nowrap md:inline-flex xl:hidden 2xl:inline-flex"><Phone aria-hidden="true" className="h-4 w-4" />{site.telefon.afisat}</a>
          <a href={href("#contact", home)} className="btn btn-aur hidden !min-h-11 !px-5 whitespace-nowrap lg:inline-flex"><Scale aria-hidden="true" className="h-4 w-4" />Evaluare gratuită</a>
          <details ref={menu} className="group xl:hidden">
            <summary aria-controls="meniu-mobil" aria-label="Meniu" className="grid h-11 w-11 place-items-center rounded-full border border-aur/40 text-aur">
              <Menu aria-hidden="true" className="h-5 w-5 group-open:hidden" /><X aria-hidden="true" className="hidden h-5 w-5 group-open:block" />
            </summary>
            <nav id="meniu-mobil" aria-label="Mobil" className="velvet absolute inset-x-0 top-full border-b border-aur/20 px-5 pb-8 pt-4 shadow-2xl">
              <ul className="relative mx-auto max-w-7xl divide-y divide-linie">
                {nav.map((n) => (
                  <li key={n.href}><a onClick={close} href={href(n.href, home)} className="flex items-center justify-between py-4 font-serif text-2xl text-ivoire">{n.label}<span aria-hidden="true" className="text-aur">→</span></a></li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function MobileBar({ home = true }: { home?: boolean }) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-aur/25 bg-carbon/95 p-2.5 pb-[max(.625rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden">
      <a href={site.telefon.href} className="btn btn-linie !min-h-12 !px-3 !text-sm"><Phone aria-hidden="true" className="h-4 w-4" />Sună</a>
      <a href={href("#contact", home)} className="btn btn-aur !min-h-12 !px-3 !text-sm whitespace-nowrap"><Scale aria-hidden="true" className="h-4 w-4" />Evaluare gratuită</a>
    </div>
  );
}
