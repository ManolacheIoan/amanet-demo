import { stock, WIDTHS, type StockKey } from "@/content/images";
import type { Media as MediaT } from "@/content/site";
import { BASE } from "@/lib";
import { Art } from "./Art";

export const srcSet = (k: StockKey) => WIDTHS.filter((w) => w <= stock[k].w).map((w) => `${BASE}/images/${k}-${w}.webp ${w}w`).join(", ");
export const src = (k: StockKey, w: (typeof WIDTHS)[number] = 828) => `${BASE}/images/${k}-${w}.webp`;

/** Fotografie responsive (WebP), lazy implicit, cu eticheta „Foto stock · exemplu”. */
export function Photo({ name, sizes, className = "", imgClassName = "", priority = false, badge = true, alt }: {
  name: StockKey; sizes: string; className?: string; imgClassName?: string; priority?: boolean; badge?: boolean; alt?: string;
}) {
  const s = stock[name];
  return (
    <div className={`relative overflow-hidden bg-grafit ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src(name)} srcSet={srcSet(name)} sizes={sizes} alt={alt ?? s.alt} width={s.w} height={s.h}
        loading={priority ? "eager" : "lazy"} decoding={priority ? "sync" : "async"} fetchPriority={priority ? "high" : "auto"}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
      {badge && <span className="photo-badge">Foto stock · exemplu</span>}
    </div>
  );
}

/** Poză sau ilustrație, după ce e definit în content/site.ts. */
export function Media({ media, sizes, label, className = "" }: { media: MediaT; sizes: string; label: string; className?: string }) {
  return "foto" in media
    ? <Photo name={media.foto} sizes={sizes} className={className} />
    : <Art name={media.art} label={label} className={className} />;
}
