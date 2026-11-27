import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { T } from "@/components/T";
import { site } from "@/content/site";
import { og } from "@/lib";

const d = "Politica de confidențialitate Aurum Amanet Tecuci (demo): ce date colectăm la amanet și evaluare, de ce și cât le păstrăm.";
export const metadata: Metadata = { title: "Politica de confidențialitate", description: d, alternates: { canonical: "./" }, openGraph: og("Politica de confidențialitate | Aurum Amanet (demo)", d, "./") };

export default function Page() {
  return (
    <Legal title="Politica de confidențialitate">
      <p>Operator: <T>{site.legal.firma}</T>, <T>{site.legal.cui}</T>, {site.adresa.text}. Contact: {site.email}.</p>
      <h2>Ce date colectăm</h2>
      <ul><li>La contractul de amanet: datele din actul de identitate, cerute de lege.</li><li>Prin formularul de evaluare: descrierea bunului și numărul de telefon.</li></ul>
      <h2>De ce</h2>
      <p>Pentru încheierea și executarea contractului, pentru obligațiile legale (inclusiv cele privind prevenirea spălării banilor) și ca să te contactăm pentru evaluarea cerută.</p>
      <h2>Cât le păstrăm</h2>
      <p>Pe durata prevăzută de lege pentru documentele contractuale și contabile: <T>[de completat]</T>. Cererile din formular: <T>[de completat]</T>.</p>
      <h2>Drepturile tale</h2>
      <p>Acces, rectificare, ștergere, restricționare, opoziție și portabilitate, conform GDPR. Poți depune plângere la ANSPDCP (dataprotection.ro).</p>
    </Legal>
  );
}
