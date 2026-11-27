/** Ilustrații line-art originale (fără mărci), pe fundal antracit cu linii aurii: înlocuiesc pozele care aveau sigle. */
const art = {
  ceas: (
    <>
      <path d="M88 18h24l4 24M88 18l-4 24M88 132h24l4-24M88 132l-4-24" />
      <circle cx="100" cy="75" r="34" />
      <circle cx="100" cy="75" r="28" strokeWidth=".6" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="100" y1="49" x2="100" y2={i % 3 ? 52 : 55} transform={`rotate(${i * 30} 100 75)`} />)}
      <path d="M100 75V58M100 75l11 6" strokeWidth="1.6" />
      <circle cx="100" cy="75" r="1.8" fill="currentColor" />
      <path d="M134 71h5v8h-5" />
    </>
  ),
  buzunar: (
    <>
      <path d="M100 14c-8 0-8 12 0 12s8-12 0-12zM100 26v6" />
      <path d="M60 20c10 10 20 12 34 2M140 20c-10 10-20 12-34 2" strokeWidth=".6" strokeDasharray="2 3" />
      <circle cx="100" cy="80" r="44" />
      <circle cx="100" cy="80" r="38" strokeWidth=".6" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="100" y1="46" x2="100" y2="51" transform={`rotate(${i * 30} 100 80)`} />)}
      <circle cx="100" cy="98" r="8" strokeWidth=".6" />
      <path d="M100 80V60M100 80l14 8" strokeWidth="1.6" />
    </>
  ),
  camera: (
    <>
      <path d="M44 52h26l8-12h28l8 12h42a6 6 0 0 1 6 6v54a6 6 0 0 1-6 6H44a6 6 0 0 1-6-6V58a6 6 0 0 1 6-6z" />
      <circle cx="100" cy="84" r="27" />
      <circle cx="100" cy="84" r="19" strokeWidth=".6" />
      <circle cx="100" cy="84" r="10" />
      <path d="M93 78a9 9 0 0 1 8-4" strokeWidth=".6" />
      <rect x="140" y="60" width="12" height="7" rx="1.5" />
      <path d="M50 44h12v8" />
    </>
  ),
  scule: (
    <>
      <path d="M50 56h70a10 10 0 0 1 10 10v8a10 10 0 0 1-10 10H96" />
      <path d="M130 64h12v12h-12M142 70h22" />
      <path d="M164 70h8" strokeWidth=".6" />
      <path d="M72 84l-8 36h30l4-36" />
      <rect x="58" y="120" width="44" height="14" rx="3" />
      <path d="M78 92h10" strokeWidth=".6" />
      <path d="M58 56V48h30v8" strokeWidth=".6" />
    </>
  ),
  tableta: (
    <>
      <rect x="56" y="22" width="88" height="112" rx="10" />
      <rect x="63" y="32" width="74" height="90" rx="3" strokeWidth=".6" />
      <circle cx="100" cy="128" r="2.4" />
      <path d="M72 108l18-22 12 13 9-9 16 18" strokeWidth=".8" />
      <circle cx="118" cy="52" r="6" strokeWidth=".8" />
    </>
  ),
  cantar: (
    <>
      <path d="M100 26v86M70 130h60M84 112h32l6 18H78z" />
      <path d="M58 40h84" />
      <circle cx="100" cy="24" r="3" />
      <path d="M58 40 42 76M58 40l16 36M142 40l-16 36M142 40l16 36" strokeWidth=".6" />
      <path d="M38 76h40a20 10 0 0 1-40 0zM122 76h40a20 10 0 0 1-40 0z" />
    </>
  ),
  seif: (
    <>
      <rect x="44" y="22" width="112" height="108" rx="8" />
      <rect x="54" y="32" width="92" height="88" rx="4" strokeWidth=".6" />
      <circle cx="100" cy="76" r="24" />
      <circle cx="100" cy="76" r="6" />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1="100" y1="52" x2="100" y2="58" transform={`rotate(${i * 45} 100 76)`} />)}
      <path d="M134 62v28" strokeWidth="2" />
      <path d="M54 130v8h16v-8M130 130v8h16v-8" strokeWidth=".6" />
    </>
  ),
} as const;
export type ArtKey = keyof typeof art;

export function Art({ name, label, className = "" }: { name: ArtKey; label: string; className?: string }) {
  return (
    <div className={`brushed relative grid place-items-center overflow-hidden ${className}`} role="img" aria-label={label}>
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_55%_at_50%_40%,rgb(200_169_106/.14),transparent_70%)]" />
      <svg aria-hidden="true" viewBox="0 0 200 150" className="relative h-[72%] w-[72%] text-aur" fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        {art[name]}
      </svg>
      <span className="photo-badge">Ilustrație · exemplu</span>
    </div>
  );
}
