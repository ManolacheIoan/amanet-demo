"use client";
import { useState } from "react";
import { MapPin } from "lucide-react";
import { site } from "@/content/site";

/** Harta Google se încarcă doar la cerere (mai rapid, fără cookie-uri terțe până la click). */
export function MapEmbed() {
  const [on, setOn] = useState(false);
  return (
    <div className="brushed relative aspect-[4/3] overflow-hidden rounded-2xl border border-aur/20 lg:aspect-auto lg:h-full lg:min-h-[22rem]">
      {on ? (
        <iframe title="Hartă Google: Tecuci, județul Galați" src={site.harta.embed} className="absolute inset-0 h-full w-full grayscale-[.4]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      ) : (
        <>
          <svg aria-hidden="true" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" fill="none">
            <path d="M-20 300C120 280 200 200 330 210s200 70 300 40" stroke="#2c2924" strokeWidth="16" />
            <path d="M180 -20c20 120 0 220 40 300s30 140 10 200M420 -20c-30 100 10 180-20 260s-60 120-40 230" stroke="#25231f" strokeWidth="9" />
            <path d="M-20 110h640M-20 390c200-20 400 10 640-30" stroke="#211f1c" strokeWidth="5" />
            <circle cx="300" cy="215" r="80" stroke="#c8a96a" strokeOpacity=".3" strokeDasharray="2 6" />
            <circle cx="300" cy="215" r="130" stroke="#c8a96a" strokeOpacity=".12" />
          </svg>
          <button type="button" onClick={() => setOn(true)} className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center transition hover:bg-white/[.02]">
            <span className="grid h-14 w-14 place-items-center rounded-full border border-aur/60 text-aur"><MapPin aria-hidden="true" className="h-6 w-6" strokeWidth={1.5} /></span>
            <span className="font-serif text-2xl text-ivoire">Afișează harta Google</span>
            <span className="text-sm text-cenusa">Punct generic: Tecuci (adresa firmei e fictivă)</span>
          </button>
        </>
      )}
    </div>
  );
}
