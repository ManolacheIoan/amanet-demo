"use client";
import { useId, useState } from "react";
import { Info } from "lucide-react";
import { calculator as c } from "@/content/site";
import { T } from "./T";

const lei = (n: number) => new Intl.NumberFormat("ro-RO", { maximumFractionDigits: 0 }).format(n);

/** Calculator orientativ: titlu × greutate × valoare pe gram din content/site.ts. */
export function Calculator() {
  const [titlu, setTitlu] = useState(c.titluri[1].id);
  const [g, setG] = useState(c.gramaj.implicit);
  const [raw, setRaw] = useState(String(c.gramaj.implicit));
  const id = useId();
  const t = c.titluri.find((x) => x.id === titlu)!;
  const valid = g >= c.gramaj.min && g <= c.gramaj.max;
  const suma = Math.round((g * t.leiPeGram) / 10) * 10;
  const p = ((Math.min(Math.max(g, c.gramaj.min), c.gramaj.max) - c.gramaj.min) / (c.gramaj.max - c.gramaj.min)) * 100;

  const setGram = (v: string) => {
    setRaw(v);
    const n = Number(v.replace(",", "."));
    if (!Number.isNaN(n)) setG(n);
  };

  return (
    <div className="grid overflow-hidden rounded-2xl border border-aur-inchis/25 bg-white/70 shadow-[0_30px_80px_-40px_rgb(60_40_10/.35)] lg:grid-cols-[1.1fr_1fr]">
      <form className="p-6 md:p-10" onSubmit={(e) => e.preventDefault()} aria-describedby={`${id}-nota`}>
        <fieldset>
          <legend className="text-sm font-bold text-cerneala">1. Titlul aurului</legend>
          <div className="mt-3 grid grid-cols-3 gap-2" role="radiogroup">
            {c.titluri.map((x) => (
              <label key={x.id} className={`cursor-pointer rounded-xl border px-3 py-3 text-center transition has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-aur-inchis ${titlu === x.id ? "border-aur-inchis bg-cerneala text-ivoire" : "border-cerneala/15 bg-white text-cerneala hover:border-aur-inchis/60"}`}>
                <input type="radio" name="titlu" value={x.id} checked={titlu === x.id} onChange={() => setTitlu(x.id)} className="sr-only" />
                <span className="block font-serif text-2xl">{x.id}</span>
                <span className={`block text-xs ${titlu === x.id ? "text-aur-deschis" : "text-sepia"}`}>{x.puritate}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-8">
          <label htmlFor={`${id}-g`} className="text-sm font-bold text-cerneala">2. Greutatea, în grame</label>
          <div className="mt-3 flex items-center gap-4">
            <input
              id={`${id}-r`} type="range" className="gram flex-1" min={c.gramaj.min} max={c.gramaj.max} step={0.5}
              value={Math.min(Math.max(g, c.gramaj.min), c.gramaj.max)} aria-label="Greutate în grame (glisor)"
              onChange={(e) => setGram(e.target.value)} style={{ "--p": `${p}%` } as React.CSSProperties}
            />
            <div className="relative w-28">
              <input
                id={`${id}-g`} inputMode="decimal" value={raw} onChange={(e) => setGram(e.target.value)} aria-invalid={!valid}
                aria-describedby={`${id}-gerr`}
                className="h-12 w-full rounded-xl border border-cerneala/20 bg-white pl-3 pr-8 text-right text-lg font-semibold text-cerneala focus:border-aur-inchis focus:outline-none focus:ring-2 focus:ring-aur-inchis/30"
              />
              <span aria-hidden="true" className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-sepia">g</span>
            </div>
          </div>
          <p id={`${id}-gerr`} className={`mt-2 text-sm ${valid ? "text-sepia" : "font-semibold text-bordo"}`}>
            {valid ? `Între ${c.gramaj.min} și ${c.gramaj.max} g. Greutatea exactă se măsoară în unitate.` : `Introdu o greutate între ${c.gramaj.min} și ${c.gramaj.max} g.`}
          </p>
        </div>
        <dl className="mt-8 grid grid-cols-2 gap-3 border-t border-cerneala/10 pt-6 text-sm">
          {c.costuri.map((x) => (
            <div key={x.label}><dt className="text-sepia">{x.label}</dt><dd className="mt-1 font-semibold text-cerneala"><T>{x.valoare}</T></dd></div>
          ))}
        </dl>
      </form>

      <div className="velvet relative flex flex-col justify-between p-6 text-fum md:p-10">
        <div className="relative" aria-live="polite">
          <p className="eyebrow text-aur">Sumă orientativă <T>{c.eticheta}</T></p>
          <p className="mt-5 font-serif text-6xl leading-none text-ivoire md:text-7xl">
            {valid ? <><span className="shimmer">{lei(suma)}</span><span className="ml-2 text-2xl text-aur">lei</span></> : <span className="text-4xl text-cenusa">—</span>}
          </p>
          <p className="mt-4 text-sm text-cenusa">
            {valid ? <>{lei(g)} g × {t.id} × {lei(t.leiPeGram)} lei/g <T>[exemplu]</T></> : "Completează greutatea."}
          </p>
        </div>
        <p id={`${id}-nota`} className="relative mt-10 flex gap-3 rounded-xl border border-aur/30 bg-black/30 p-4 text-sm leading-relaxed text-fum">
          <Info aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-aur" />
          {c.nota}
        </p>
      </div>
    </div>
  );
}
