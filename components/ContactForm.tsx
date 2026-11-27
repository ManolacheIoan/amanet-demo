"use client";
import { useId, useRef, useState } from "react";
import { Camera, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { site } from "@/content/site";
import { BASE, waLink } from "@/lib";

type Err = Partial<Record<"descriere" | "telefon" | "acord", string>>;

/** Evaluare rapidă: descriere + poză (doar vizual, nu se încarcă nicăieri) + telefon. Formspree placeholder → mesaj demo. */
export function ContactForm() {
  const id = useId();
  const form = useRef<HTMLFormElement>(null);
  const [err, setErr] = useState<Err>({});
  const [file, setFile] = useState("");
  const [state, setState] = useState<"idle" | "demo" | "sent" | "error">("idle");
  const [wa, setWa] = useState("");

  const validate = (fd: FormData) => {
    const e: Err = {};
    if (String(fd.get("descriere") ?? "").trim().length < 5) e.descriere = "Descrie pe scurt bunul (ex. „inel aur 14K, aprox. 4 g”).";
    if (!/^(\+?4?0)?\s?7\d{2}[\s.-]?\d{3}[\s.-]?\d{3}$/.test(String(fd.get("telefon") ?? "").trim())) e.telefon = "Introdu un număr de mobil valid, ex. 0722 123 456.";
    if (!fd.get("acord")) e.acord = "Avem nevoie de acordul tău ca să te putem suna.";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const e = validate(fd);
    setErr(e);
    if (Object.keys(e).length) { (form.current?.querySelector(`[name=${Object.keys(e)[0]}]`) as HTMLElement | null)?.focus(); return; }
    const text = `Bună ziua! Aș dori o evaluare rapidă.\nBun: ${fd.get("descriere")}\nTelefon: ${fd.get("telefon")}${file ? "\n(Am o poză, o trimit aici.)" : ""}`;
    setWa(waLink(text, site.whatsapp));
    if (site.formspree.includes("[")) { setState("demo"); return; }
    try {
      fd.delete("poza");
      const r = await fetch(site.formspree, { method: "POST", body: fd, headers: { Accept: "application/json" } });
      setState(r.ok ? "sent" : "error");
    } catch { setState("error"); }
  };

  const f = (k: keyof Err) => ({ "aria-invalid": !!err[k], "aria-describedby": err[k] ? `${id}-${k}` : undefined });

  return (
    <form ref={form} noValidate onSubmit={onSubmit} className="vitrina p-6 md:p-8">
      <div className="relative z-[3]">
        <h3 className="font-serif text-3xl text-ivoire">Evaluare rapidă</h3>
        <p className="mt-2 text-sm text-cenusa">Spune-ne ce ai. Te sunăm cu o estimare orientativă, fără obligații.</p>
        <div className="mt-7 space-y-5">
          <div>
            <label htmlFor={`${id}-d`} className="mb-2 block text-sm font-semibold text-fum">Ce bun vrei să evaluăm?</label>
            <textarea id={`${id}-d`} name="descriere" rows={3} className="field resize-y" placeholder="ex. Lănțișor aur 18K, aprox. 6 g" {...f("descriere")} />
            {err.descriere && <p id={`${id}-descriere`} className="field-err">{err.descriere}</p>}
          </div>
          <div>
            <span className="mb-2 block text-sm font-semibold text-fum" id={`${id}-pl`}>Poză (opțional)</span>
            <label className="flex cursor-pointer items-center gap-4 rounded-xl border border-dashed border-aur/40 p-4 transition hover:border-aur has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-aur">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-aur/40 text-aur"><Camera aria-hidden="true" className="h-5 w-5" /></span>
              <span className="text-sm text-cenusa">{file ? <span className="text-fum">{file}</span> : "Alege o poză a bunului"}<span className="block text-xs">Demo: poza nu se încarcă nicăieri.</span></span>
              <input type="file" name="poza" accept="image/*" aria-labelledby={`${id}-pl`} className="sr-only" onChange={(e) => setFile(e.target.files?.[0]?.name ?? "")} />
            </label>
          </div>
          <div>
            <label htmlFor={`${id}-t`} className="mb-2 block text-sm font-semibold text-fum">Telefon</label>
            <input id={`${id}-t`} name="telefon" type="tel" autoComplete="tel" inputMode="tel" className="field" placeholder="07XX XXX XXX" {...f("telefon")} />
            {err.telefon && <p id={`${id}-telefon`} className="field-err">{err.telefon}</p>}
          </div>
          <div>
            <label className="flex gap-3 text-sm text-cenusa">
              <input type="checkbox" name="acord" className="mt-0.5 h-5 w-5 shrink-0 accent-[#c8a96a]" {...f("acord")} />
              <span>Sunt de acord să fiu contactat pentru evaluare. Detalii în <a className="text-aur-deschis underline underline-offset-2" href={`${BASE}/confidentialitate/`}>politica de confidențialitate</a>.</span>
            </label>
            {err.acord && <p id={`${id}-acord`} className="field-err">{err.acord}</p>}
          </div>
        </div>
        <button type="submit" className="btn btn-aur mt-7 w-full"><Send aria-hidden="true" className="h-4 w-4" />Trimite cererea</button>
        <div aria-live="polite">
          {state !== "idle" && (
            <div className={`mt-5 rounded-xl border p-4 text-sm ${state === "error" ? "border-red-400/40 text-red-200" : "border-aur/40 text-fum"}`}>
              <p className="flex items-start gap-2 font-semibold">
                <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-aur" />
                {state === "demo" && <span className="note-demo">Demo: formularul nu trimite date (endpoint Formspree de completat). Poți trimite cererea pe WhatsApp.</span>}
                {state === "sent" && "Mulțumim! Te sunăm în programul de lucru."}
                {state === "error" && "Nu am putut trimite. Încearcă pe WhatsApp sau sună-ne."}
              </p>
              {state !== "sent" && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-linie mt-3 !min-h-11 w-full !text-sm"><MessageCircle aria-hidden="true" className="h-4 w-4" />Trimite pe WhatsApp</a>}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
