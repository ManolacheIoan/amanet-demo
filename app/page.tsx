import { Banknote, Calculator as CalcIcon, Check, ExternalLink, EyeOff, FileText, Phone, Scale, Star, Vault, Clock, MapPin, Mail, ShieldCheck } from "lucide-react";
import { acte, categorii, cumparamAur, deCeNoi, intrebari, intrebariNota, pasi, rascumparare, site } from "@/content/site";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Heading } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { Media, Photo } from "@/components/Photo";
import { Art } from "@/components/Art";
import { Monogram } from "@/components/Monogram";
import { Calculator } from "@/components/Calculator";
import { Shop } from "@/components/Shop";
import { ContactForm } from "@/components/ContactForm";
import { MapEmbed } from "@/components/MapEmbed";
import { T } from "@/components/T";

const icons = { scale: Scale, banknote: Banknote, "eye-off": EyeOff, vault: Vault };
const roman = ["I", "II", "III", "IV"];

export default function Home() {
  return (
    <>
      <Header />
      <main id="continut">
        {/* 1. HERO */}
        <section aria-labelledby="hero-title" className="velvet relative -mt-20 overflow-hidden pt-20 md:-mt-24 md:pt-24">
          <div className="absolute inset-y-0 right-0 hidden md:block md:w-[58%] lg:w-[52%]">
            <Photo name="hero" priority badge={false} sizes="55vw" className="h-full !bg-transparent" imgClassName="opacity-90" />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-carbon via-carbon/50 to-transparent" />
            <span className="photo-badge">Foto stock · exemplu</span>
          </div>
          <div className="relative mx-auto grid max-w-7xl items-center px-5 pb-20 pt-10 md:min-h-[44rem] md:px-8 md:pb-24">
            <div className="max-w-2xl">
              {/* Pe mobil: medalion cu bijuteria, ramă aurie dublă (ca o vitrină rotundă) */}
              <div className="relative mb-10 h-44 w-44 md:hidden">
                <div aria-hidden="true" className="absolute -inset-3 rounded-full border border-aur/30" />
                <div aria-hidden="true" className="seal-shine absolute -inset-3 rounded-full" />
                <Photo name="hero" priority badge={false} sizes="176px" className="h-full w-full rounded-full border border-aur/70 shadow-[0_0_60px_-10px_rgb(200_169_106/.45)]" imgClassName="scale-125" />
                <span className="photo-badge !-bottom-3 !right-auto !left-1/2 -translate-x-1/2 whitespace-nowrap">Foto stock · exemplu</span>
              </div>
              <p className="eyebrow flex items-center gap-3 text-aur"><span className="h-px w-10 bg-aur" />Casă de amanet · Tecuci</p>
              <h1 id="hero-title" className="mt-7 font-serif text-[2.75rem] leading-[1.02] text-ivoire sm:text-6xl lg:text-[5.2rem]">
                Bani pe loc, <em className="shimmer not-italic">în siguranță</em>, pe bunurile tale de valoare
              </h1>
              <p className="mt-7 max-w-md text-lg leading-relaxed text-fum md:text-xl">Evaluare gratuită, fără obligații.</p>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a href="#calculator" className="btn btn-aur"><CalcIcon aria-hidden="true" className="h-5 w-5" />Calculează împrumutul</a>
                <a href={site.telefon.href} className="btn btn-linie"><Phone aria-hidden="true" className="h-5 w-5" />Sună acum</a>
              </div>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 text-sm text-cenusa">
                {["Aur 14K · 18K · 22K", "Electronice și ceasuri", "Bunuri păstrate în seif"].map((x) => (
                  <li key={x} className="flex items-center gap-2"><span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-aur" />{x}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="hairline absolute inset-x-0 bottom-0" />
        </section>

        {/* 2. CE PRIMIM */}
        <section id="ce-primim" aria-labelledby="ce-primim-t" className="velvet relative py-24 md:py-32">
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <Heading id="ce-primim-t" eyebrow="Ce primim la amanet" title="Fiecare bun, tratat ca o piesă de vitrină" intro="Condițiile de mai jos sunt orientative. Evaluarea finală se face în unitate, în fața ta." />
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {categorii.map((c, i) => (
                <Reveal as="li" key={c.id} delay={(i % 4) * 0.06} className={`vitrina flex flex-col ${i === 0 ? "xl:col-span-2 xl:row-span-1" : ""}`}>
                  <Media media={c.media} label={`Ilustrație: ${c.titlu}`} sizes="(min-width:1280px) 25vw, (min-width:640px) 45vw, 90vw" className={`vitrina-media ${i === 0 ? "aspect-[4/3] xl:aspect-[16/9]" : "aspect-[4/3]"}`} />
                  <div className="relative z-[3] flex flex-1 flex-col p-6">
                    <p className="text-xs font-semibold tracking-[.2em] text-aur uppercase">{c.detaliu}</p>
                    <h3 className="mt-2 font-serif text-2xl text-ivoire">{c.titlu}</h3>
                    <ul className="mt-4 space-y-1.5 text-sm text-fum">
                      {c.acceptam.map((a) => <li key={a} className="flex gap-2"><Check aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-aur" />{a}</li>)}
                    </ul>
                    <div className="mt-auto pt-5">
                      <div className="hairline mb-4 opacity-30" />
                      <p className="eyebrow text-[.6rem] text-cenusa">Condiții orientative</p>
                      <p className="mt-2 text-sm text-cenusa">{c.conditii.join(" · ")}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 3. CALCULATOR */}
        <section id="calculator" aria-labelledby="calc-t" className="paper on-light py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-5 md:px-8">
            <Heading light id="calc-t" eyebrow="Calculator împrumut pe aur" title="Cât poți primi pe aurul tău?" intro="Alege titlul și greutatea. Îți arătăm o sumă orientativă, calculată cu valori pe gram [exemplu]." />
            <Reveal><Calculator /></Reveal>
          </div>
        </section>

        {/* 4. CUM FUNCȚIONEAZĂ */}
        <section id="cum-functioneaza" aria-labelledby="pasi-t" className="brushed relative py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <Heading id="pasi-t" eyebrow="Cum funcționează" title="Patru pași, fără grabă și fără surprize" />
            <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
              <div aria-hidden="true" className="absolute left-[1.6rem] top-2 bottom-2 w-px bg-gradient-to-b from-aur/60 via-aur/30 to-transparent md:inset-x-0 md:top-[3.1rem] md:bottom-auto md:left-0 md:h-px md:w-auto md:bg-gradient-to-r" />
              {pasi.map((p, i) => (
                <Reveal as="li" key={p.titlu} delay={i * 0.1} className="relative grid grid-cols-[3.2rem_1fr] gap-5 md:block">
                  <span className="relative z-10 font-serif text-[3.2rem] leading-none text-aur md:text-[6.5rem] md:text-transparent md:[-webkit-text-stroke:1px_var(--color-aur)]">
                    <span className="md:bg-carbon/0">{String(i + 1).padStart(2, "0")}</span>
                  </span>
                  <div className="md:mt-6">
                    <h3 className="font-serif text-2xl text-ivoire">{p.titlu}</h3>
                    <p className="mt-3 leading-relaxed text-cenusa">{p.text}</p>
                  </div>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* 5. RĂSCUMPĂRARE */}
        <section id="rascumparare" aria-labelledby="rasc-t" className="paper on-light py-24 md:py-32">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.5fr]">
            <div>
              <Heading light id="rasc-t" eyebrow="Răscumpărare și prelungire" title="Bunul tău rămâne al tău" intro={rascumparare.intro} />
              <Reveal className="rounded-2xl border border-aur-inchis/25 bg-white/60 p-6">
                <p className="eyebrow text-aur-inchis">Costuri</p>
                <ul className="mt-4 space-y-2 text-cerneala">{rascumparare.costuri.map((c) => <li key={c}><T>{c}</T></li>)}</ul>
                <p className="mt-4 text-sm text-sepia">Costul total îți este comunicat în scris înainte de semnare.</p>
              </Reveal>
            </div>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-aur-inchis/20 bg-aur-inchis/20 sm:grid-cols-2">
              {rascumparare.puncte.map((p, i) => (
                <Reveal as="li" key={p.titlu} delay={i * 0.06} className="bg-ivoire p-7 md:p-9">
                  <p className="font-serif text-lg text-aur-inchis">{roman[i]}</p>
                  <h3 className="mt-3 font-serif text-2xl text-cerneala">{p.titlu}</h3>
                  <p className="mt-3 leading-relaxed text-sepia">{p.text}</p>
                  <p className="mt-5 flex items-center gap-2 text-sm font-semibold text-cerneala"><Clock aria-hidden="true" className="h-4 w-4 text-aur-inchis" /><T>{p.termen}</T></p>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 6. MAGAZIN */}
        <section id="magazin" aria-labelledby="mag-t" className="velvet relative py-24 md:py-32">
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <Heading id="mag-t" eyebrow="Magazin" title="Bunuri verificate, la vânzare" intro="Piese din amanet nerăscumpărate, verificate înainte de vânzare. Produsele și prețurile de mai jos sunt [exemplu]." />
            <Shop />
          </div>
        </section>

        {/* 7. CUMPĂRĂM AUR */}
        <section id="cumparam-aur" aria-labelledby="aur-t" className="relative overflow-hidden bg-[#1a0f10] py-24 md:py-32">
          <Photo name="lingouri" sizes="100vw" badge={false} className="!absolute inset-0 !bg-transparent" imgClassName="opacity-30" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-[#1a0f10] via-[#1a0f10]/90 to-bordo/60" />
          <span className="photo-badge">Foto stock · exemplu</span>
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 md:px-8 lg:grid-cols-2">
            <div>
              <Heading id="aur-t" eyebrow="Cumpărăm aur" title="Vinzi aurul? Îl cântărim în fața ta" intro={cumparamAur.intro} />
              <ul className="-mt-4 space-y-3 text-fum">{cumparamAur.puncte.map((p) => <li key={p} className="flex gap-3"><Check aria-hidden="true" className="mt-1 h-4 w-4 shrink-0 text-aur" /><span><T>{p}</T></span></li>)}</ul>
            </div>
            <Reveal className="rounded-2xl border border-aur/30 bg-carbon/70 p-7 backdrop-blur md:p-10">
              <p className="eyebrow text-aur">Preț orientativ pe gram</p>
              <dl className="mt-6 divide-y divide-aur/15">
                {cumparamAur.preturi.map((p) => (
                  <div key={p.titlu} className="flex items-baseline justify-between gap-4 py-4">
                    <dt className="font-serif text-3xl text-ivoire">{p.titlu}</dt>
                    <dd className="text-right text-lg font-semibold text-aur-deschis"><T>{p.pret}</T></dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-sm leading-relaxed text-cenusa">{cumparamAur.nota}</p>
              <a href="#contact" className="btn btn-aur mt-7 w-full"><Scale aria-hidden="true" className="h-5 w-5" />Cere o evaluare</a>
            </Reveal>
          </div>
        </section>

        {/* 8. DE CE NOI */}
        <section id="de-ce-noi" aria-labelledby="noi-t" className="paper on-light py-24 md:py-32">
          <div className="mx-auto max-w-7xl px-5 md:px-8">
            <div className="grid items-end gap-10 lg:grid-cols-[1.3fr_1fr]">
              <Heading light id="noi-t" eyebrow="De ce noi" title="Discreți, corecți, atenți la fiecare gram" />
              <Reveal className="mb-12 hidden overflow-hidden rounded-2xl border border-aur-inchis/20 md:mb-16 lg:block"><Art name="cantar" label="Ilustrație: cântar de precizie" className="aspect-[16/9]" /></Reveal>
            </div>
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {deCeNoi.map((d, i) => {
                const I = icons[d.icon];
                return (
                  <Reveal as="li" key={d.titlu} delay={i * 0.07} className="rounded-2xl border border-aur-inchis/20 bg-white/60 p-7 transition duration-500 hover:border-aur-inchis/50 hover:bg-white">
                    <span className="grid h-14 w-14 place-items-center rounded-full border border-aur-inchis/40 text-aur-inchis"><I aria-hidden="true" className="h-6 w-6" strokeWidth={1.4} /></span>
                    <h3 className="mt-6 font-serif text-2xl text-cerneala">{d.titlu}</h3>
                    <p className="mt-3 leading-relaxed text-sepia"><T>{d.text}</T></p>
                  </Reveal>
                );
              })}
            </ul>
          </div>
        </section>

        {/* 9 + 10. ACTE + ÎNTREBĂRI */}
        <section id="intrebari" aria-labelledby="faq-t" className="velvet relative py-24 md:py-32">
          <div className="relative mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <Reveal className="vitrina p-7 md:p-9">
                <div id="acte" className="relative z-[3]">
                  <p className="eyebrow flex items-center gap-2 text-aur"><FileText aria-hidden="true" className="h-4 w-4" />Acte necesare <T>{`[${acte.nota.toLowerCase()}]`}</T></p>
                  <ul className="mt-6 space-y-4">
                    {acte.lista.map((a) => <li key={a} className="flex gap-3 text-fum"><ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-aur" strokeWidth={1.5} />{a}</li>)}
                  </ul>
                </div>
              </Reveal>
              <Reveal className="mt-8 hidden justify-center text-aur/25 lg:flex"><Monogram className="h-40 w-40" /></Reveal>
            </div>
            <div>
              <Heading id="faq-t" eyebrow="Întrebări frecvente" title="Ce e bine să știi înainte" />
              <div className="divide-y divide-aur/15 border-y border-aur/15">
                {intrebari.map((x) => (
                  <details key={x.q} className="group">
                    <summary className="flex items-center justify-between gap-6 py-6 font-serif text-xl text-ivoire transition hover:text-aur-deschis md:text-2xl">
                      {x.q}
                      <span aria-hidden="true" className="chev grid h-9 w-9 shrink-0 place-items-center rounded-full border border-aur/40 text-xl text-aur transition-transform duration-500">+</span>
                    </summary>
                    <p className="max-w-2xl pb-7 leading-relaxed text-cenusa">{x.a}</p>
                  </details>
                ))}
              </div>
              <p className="mt-6 text-sm italic text-cenusa">{intrebariNota}</p>
            </div>
          </div>
        </section>

        {/* 11. RECENZII */}
        <section id="recenzii" aria-labelledby="rec-t" className="brushed py-20">
          <div className="mx-auto max-w-4xl px-5 md:px-8">
            <Reveal className="vitrina flex flex-col items-center gap-8 p-8 text-center md:flex-row md:p-12 md:text-left">
              <div className="relative z-[3] shrink-0">
                <p className="font-serif text-6xl text-ivoire"><T>{site.recenzii.nota}</T></p>
                <div className="mt-3 flex justify-center gap-1 text-aur md:justify-start" aria-hidden="true">{Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}</div>
                <p className="mt-2 text-sm text-cenusa"><T>{site.recenzii.numar}</T> pe Google</p>
              </div>
              <div className="relative z-[3]">
                <h2 id="rec-t" className="font-serif text-3xl text-ivoire">Ce spun clienții</h2>
                <p className="mt-3 text-cenusa">Nu publicăm aici texte de recenzii. Le găsești, nemodificate, direct pe Google.</p>
                <a href={site.recenzii.link} target="_blank" rel="noopener noreferrer" className="btn btn-linie mt-6">Vezi recenziile pe Google<ExternalLink aria-hidden="true" className="h-4 w-4" /><span className="sr-only"> (fereastră nouă)</span></a>
              </div>
            </Reveal>
          </div>
        </section>

        {/* 12. CONTACT */}
        <section id="contact" aria-labelledby="contact-t" className="velvet relative py-24 md:py-32">
          <div className="relative mx-auto max-w-7xl px-5 md:px-8">
            <Heading id="contact-t" eyebrow="Contact" title="Treci pe la noi sau scrie-ne" intro="Evaluarea e gratuită și nu te obligă la nimic." />
            <div className="grid gap-8 lg:grid-cols-[1fr_1fr_1.1fr]">
              <Reveal className="space-y-6">
                {[
                  { I: MapPin, t: "Adresă", v: <>{site.adresa.text}<span className="block text-xs text-cenusa">Adresă fictivă</span></> },
                  { I: Phone, t: "Telefon", v: <a className="hover:text-aur-deschis" href={site.telefon.href}>{site.telefon.afisat}</a> },
                  { I: Mail, t: "Email", v: <a className="hover:text-aur-deschis" href={`mailto:${site.email}`}>{site.email}</a> },
                ].map(({ I, t, v }) => (
                  <div key={t} className="flex gap-4">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-aur/40 text-aur"><I aria-hidden="true" className="h-5 w-5" strokeWidth={1.5} /></span>
                    <div><p className="eyebrow text-[.62rem] text-cenusa">{t}</p><p className="mt-1 text-lg text-ivoire">{v}</p></div>
                  </div>
                ))}
                <div className="rounded-2xl border border-aur/20 p-6">
                  <p className="eyebrow flex items-center gap-2 text-aur"><Clock aria-hidden="true" className="h-4 w-4" /><T>{site.programNota}</T></p>
                  <dl className="mt-4 space-y-2">
                    {site.program.map((p) => <div key={p.zile} className="flex justify-between gap-4"><dt className="text-cenusa">{p.zile}</dt><dd className="font-semibold text-ivoire">{p.ore}</dd></div>)}
                  </dl>
                </div>
              </Reveal>
              <Reveal delay={0.08} className="min-h-[18rem]"><MapEmbed /></Reveal>
              <Reveal delay={0.16}><ContactForm /></Reveal>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}
