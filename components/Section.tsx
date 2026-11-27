import { T } from "./T";
import { Reveal } from "./Reveal";

/** Titlu de secțiune: număr roman fin, eyebrow, titlu serif, linie aurie. */
export function Heading({ eyebrow, title, intro, light = false, center = false, id }: {
  eyebrow: string; title: string; intro?: string; light?: boolean; center?: boolean; id?: string;
}) {
  return (
    <Reveal className={`mb-12 max-w-2xl md:mb-16 ${center ? "mx-auto text-center" : ""}`}>
      <p className={`eyebrow ${light ? "text-aur-inchis" : "text-aur"}`}>{eyebrow}</p>
      <h2 id={id} className={`mt-4 font-serif text-[2.1rem] leading-[1.08] md:text-5xl ${light ? "text-cerneala" : "text-ivoire"}`}>{title}</h2>
      <div className={`hairline mt-6 w-24 ${center ? "mx-auto" : ""}`} />
      {intro && <p className={`mt-6 text-lg leading-relaxed ${light ? "text-sepia" : "text-cenusa"}`}><T>{intro}</T></p>}
    </Reveal>
  );
}
