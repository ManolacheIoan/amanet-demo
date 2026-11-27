# Aurum Amanet — site demonstrativ (firmă fictivă)

Demo Manotek: casă de amanet fictivă din Tecuci. Next.js (App Router, export static) + Tailwind 4 + Framer Motion, publicat pe GitHub Pages.

- Tot conținutul: `content/site.ts` (orice „[...]” apare pe site ca etichetă vizibilă).
- Valori calculator: `calculator.titluri[].leiPeGram`. Produse: `produse`. Preț cumpărare aur: `cumparamAur.preturi`.
- Poze: `scripts/images.mjs` (surse în `CREDITS.md`), OG + apple-icon: `scripts/brand.mjs`.
- QA: `npm run build && node scripts/serve.mjs 4391` apoi `node scripts/check.mjs http://localhost:4391/` și `sh scripts/lh.sh <url> out.json`.
