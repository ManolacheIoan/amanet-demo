import { ExternalLink } from "lucide-react";
import { nav, site } from "@/content/site";
import { BASE } from "@/lib";
import { Monogram } from "./Monogram";
import { T } from "./T";

export function Footer({ home = true }: { home?: boolean }) {
  return (
    <footer className="brushed border-t border-aur/20 pb-28 pt-16 text-sm text-cenusa md:pb-12">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <span className="seal-shine inline-block text-aur"><Monogram className="h-16 w-16" /></span>
            <p className="mt-5 font-serif text-3xl tracking-[.06em] text-ivoire">AURUM</p>
            <p className="mt-1 text-[.65rem] font-semibold tracking-[.42em] text-aur">AMANET · TECUCI</p>
            <p className="mt-5 max-w-xs leading-relaxed">{site.descriere}</p>
          </div>
          <div>
            <h2 className="eyebrow text-aur">Pagini</h2>
            <ul className="mt-5 space-y-2.5">
              {nav.map((n) => <li key={n.href}><a className="hover:text-aur-deschis" href={home ? n.href : `${BASE}/${n.href}`}>{n.label}</a></li>)}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-aur">Contact</h2>
            <ul className="mt-5 space-y-2.5">
              <li>{site.adresa.text}</li>
              <li><a className="hover:text-aur-deschis" href={site.telefon.href}>{site.telefon.afisat}</a></li>
              <li><a className="hover:text-aur-deschis" href={`mailto:${site.email}`}>{site.email}</a></li>
              {site.program.map((p) => <li key={p.zile}>{p.zile}: {p.ore}</li>)}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-aur">Date firmă</h2>
            <ul className="mt-5 space-y-2.5">
              <li><T>{site.legal.firma}</T></li>
              <li><T>{site.legal.cui}</T></li>
              <li><T>{site.legal.regCom}</T></li>
              <li><T>{site.legal.registru}</T></li>
            </ul>
          </div>
        </div>
        <div className="hairline my-10" />
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><a className="hover:text-aur-deschis" href={`${BASE}/confidentialitate/`}>Confidențialitate</a></li>
            <li><a className="hover:text-aur-deschis" href={`${BASE}/cookies/`}>Cookies</a></li>
            <li><a className="hover:text-aur-deschis" href={`${BASE}/termeni/`}>Termeni</a></li>
            <li><a className="inline-flex items-center gap-1 hover:text-aur-deschis" href="https://anpc.ro" target="_blank" rel="noopener noreferrer">ANPC<ExternalLink aria-hidden="true" className="h-3 w-3" /><span className="sr-only"> (fereastră nouă)</span></a></li>
            <li><a className="inline-flex items-center gap-1 hover:text-aur-deschis" href="https://ec.europa.eu/consumers/odr" target="_blank" rel="noopener noreferrer">SOL — soluționarea online a litigiilor<ExternalLink aria-hidden="true" className="h-3 w-3" /><span className="sr-only"> (fereastră nouă)</span></a></li>
          </ul>
          <p>© {new Date().getFullYear()} {site.nume} — firmă fictivă. Site demonstrativ realizat de <span className="text-aur-deschis">Manotek</span>.</p>
        </div>
      </div>
    </footer>
  );
}
