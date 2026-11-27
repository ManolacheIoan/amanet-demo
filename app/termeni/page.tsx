import type { Metadata } from "next";
import { Legal } from "@/components/Legal";
import { T } from "@/components/T";
import { calculator } from "@/content/site";
import { og } from "@/lib";

const d = "Termenii de utilizare ai site-ului Aurum Amanet Tecuci (demo): informații orientative, condițiile exacte sunt în contract.";
export const metadata: Metadata = { title: "Termeni și condiții", description: d, alternates: { canonical: "./" }, openGraph: og("Termeni și condiții | Aurum Amanet (demo)", d, "./") };

export default function Page() {
  return (
    <Legal title="Termeni și condiții">
      <h2>Informații orientative</h2>
      <p>Sumele din calculator, prețurile pe gram și prețurile produselor au caracter orientativ. {calculator.nota}</p>
      <h2>Contractul de amanet</h2>
      <p>Condițiile exacte (termen, dobândă, DAE, taxe, perioadă de grație) sunt cele din contract. Dobândă: <T>[de completat]</T>. DAE: <T>[de completat]</T>.</p>
      <h2>Produse la vânzare</h2>
      <p>Disponibilitatea și prețul se confirmă în unitate. Garanția produselor second-hand: <T>[de completat]</T>.</p>
      <h2>Litigii</h2>
      <p>Te poți adresa ANPC (anpc.ro) sau platformei europene SOL (ec.europa.eu/consumers/odr).</p>
    </Legal>
  );
}
