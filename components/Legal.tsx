import { Header, MobileBar } from "./Header";
import { Footer } from "./Footer";

/** Pagină simplă de text legal (exemplu, de verificat cu un specialist). */
export function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <Header home={false} />
      <main id="continut" className="paper on-light py-20 md:py-28">
        <article className="mx-auto max-w-3xl px-5 md:px-8 [&_h2]:mt-10 [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-cerneala [&_li]:mt-2 [&_p]:mt-4 [&_p]:leading-relaxed [&_p]:text-sepia [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-sepia">
          <p className="eyebrow !mt-0 text-aur-inchis">Aurum Amanet</p>
          <h1 className="mt-4 font-serif text-4xl text-cerneala md:text-5xl">{title}</h1>
          <p className="!mt-6 inline-block rounded-full border border-dashed border-bordo px-4 py-1 text-sm font-semibold !text-bordo">Text exemplu — de verificat</p>
          {children}
        </article>
      </main>
      <Footer home={false} />
      <MobileBar home={false} />
    </>
  );
}
