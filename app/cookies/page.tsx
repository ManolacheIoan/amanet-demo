import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { og } from "@/lib";

const d = "Politica de cookies Aurum Amanet Tecuci (demo): site-ul nu folosește cookie-uri de analiză sau marketing.";
export const metadata: Metadata = { title: "Politica de cookies", description: d, alternates: { canonical: "./" }, openGraph: og("Politica de cookies | Aurum Amanet (demo)", d, "./") };

export default function Page() {
  return (
    <Legal title="Politica de cookies">
      <p>Acest site nu setează cookie-uri proprii de analiză sau de marketing.</p>
      <h2>Servicii terțe</h2>
      <p>Harta Google se încarcă doar dacă apeși „Afișează harta”. Din acel moment, Google poate seta cookie-uri conform politicii sale. Linkurile spre WhatsApp și Google deschid site-urile respective.</p>
      <h2>Cum le controlezi</h2>
      <p>Poți șterge sau bloca cookie-urile din setările browserului.</p>
    </Legal>
  );
}
