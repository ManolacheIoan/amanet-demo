"use client";
import { useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { filtre, produse, site } from "@/content/site";
import { waLink } from "@/lib";
import { Media } from "./Photo";
import { T, plain } from "./T";

/** Magazin: grid de produse cu filtre; „Întreabă de produs” deschide WhatsApp cu mesaj precompletat. */
export function Shop() {
  const [f, setF] = useState<(typeof filtre)[number]>("Toate");
  const list = f === "Toate" ? produse : produse.filter((p) => p.categorie === f);
  return (
    <>
      <div role="group" aria-label="Filtrează produsele" className="-mx-5 mb-10 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:flex-wrap md:px-0">
        {filtre.map((x) => {
          const n = x === "Toate" ? produse.length : produse.filter((p) => p.categorie === x).length;
          return (
            <button key={x} type="button" aria-pressed={f === x} onClick={() => setF(x)}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition ${f === x ? "border-aur bg-aur text-carbon" : "border-aur/30 text-fum hover:border-aur/70 hover:text-aur-deschis"}`}>
              {x} <span className={f === x ? "text-carbon/70" : "text-cenusa"}>({n})</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">{list.length} produse afișate</p>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {list.map((p) => (
            <m.li key={p.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="vitrina flex flex-col">
              <Media media={p.media} label={`Ilustrație: ${p.nume}`} sizes="(min-width:1280px) 300px, (min-width:640px) 45vw, 90vw" className="vitrina-media aspect-[4/3]" />
              <div className="relative z-[3] flex flex-1 flex-col p-5">
                <p className="eyebrow text-[.62rem] text-aur">{p.categorie}</p>
                <h3 className="mt-2 font-serif text-xl text-ivoire">{p.nume}</h3>
                <p className="mt-1 text-sm text-cenusa">Stare: {p.stare} <T>[exemplu]</T></p>
                <p className="mt-4 text-lg font-semibold text-aur-deschis"><T>{p.pret}</T></p>
                <a href={waLink(`Bună ziua! Mă interesează produsul „${p.nume}” (${plain(p.pret)}) de pe site-ul ${site.nume}. Mai este disponibil?`, site.whatsapp)}
                  target="_blank" rel="noopener noreferrer" className="btn btn-linie mt-5 !min-h-11 w-full !text-sm">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />Întreabă de produs<span className="sr-only"> {p.nume} (WhatsApp, fereastră nouă)</span>
                </a>
              </div>
            </m.li>
          ))}
        </AnimatePresence>
      </ul>
    </>
  );
}
