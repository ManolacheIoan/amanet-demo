import type { Metadata } from "next";
import { Header, MobileBar } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Monogram } from "@/components/Monogram";
import { BASE } from "@/lib";

export const metadata: Metadata = { title: "Pagina nu există", robots: { index: false } };

export default function NotFound() {
  return (
    <>
      <Header home={false} />
      <main id="continut" className="velvet relative grid min-h-[70vh] place-items-center px-5 py-24 text-center">
        <div className="relative">
          <Monogram className="mx-auto h-24 w-24 text-aur" />
          <h1 className="mt-8 font-serif text-5xl text-ivoire">Pagina nu există</h1>
          <p className="mt-4 text-cenusa">Linkul e greșit sau pagina a fost mutată.</p>
          <a href={`${BASE}/`} className="btn btn-aur mt-8">Înapoi la prima pagină</a>
        </div>
      </main>
      <Footer home={false} />
      <MobileBar home={false} />
    </>
  );
}
