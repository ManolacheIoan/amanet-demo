/** Monograma Aurum: „A” din linii fine, într-un sigiliu rotund cu gradații, ca o ștanță de titlu. */
export function Monogram({ className = "", title }: { className?: string; title?: string }) {
  const ticks = Array.from({ length: 48 }, (_, i) => i * 7.5);
  return (
    <svg viewBox="0 0 64 64" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} fill="none" stroke="currentColor" strokeLinecap="round">
      <circle cx="32" cy="32" r="30.5" strokeWidth="1.1" />
      <circle cx="32" cy="32" r="25.5" strokeWidth=".6" />
      {ticks.map((a) => (
        <line key={a} x1="32" y1="2.9" x2="32" y2={a % 45 === 0 ? 6.6 : 4.8} strokeWidth=".45" transform={`rotate(${a} 32 32)`} />
      ))}
      <path d="M20.5 45.5 32 15.5l11.5 30" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M25.2 45.5 32 27.6" strokeWidth=".6" />
      <path d="M24.6 36.6h14.8" strokeWidth="1" />
      <path d="M17.6 45.5h6M40.4 45.5h6" strokeWidth="1" />
      <path d="M32 9.4l1.2 1.6-1.2 1.6-1.2-1.6z" fill="currentColor" stroke="none" />
      <path d="M32 51.4l1.2 1.6-1.2 1.6-1.2-1.6z" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-3">
      <span className="seal-shine block text-aur"><Monogram className={compact ? "h-9 w-9" : "h-11 w-11"} /></span>
      <span className="leading-none">
        <span className="block font-serif text-[1.35rem] tracking-[.06em] text-ivoire">AURUM</span>
        <span className="mt-1 block text-[.6rem] font-semibold tracking-[.42em] text-aur">AMANET · TECUCI</span>
      </span>
    </span>
  );
}
