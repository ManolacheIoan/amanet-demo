// Prelucrează pozele sursă (Unsplash) cu aceeași corecție caldă „lumină de vitrină” și le exportă WebP responsive.
// Folosire: node scripts/images.mjs <folder-surse>
import sharp from "sharp";
const src = process.argv[2];
const widths = [480, 828, 1280, 1600];
// crop opțional (fracțiuni) — telefon: doar zona camerei (fără sigla de pe spate); lingouri: estompare (fără marcajele monetăriei)
const jobs = {
  hero: {}, inel: {}, argint: {}, bratara: {}, lant: {}, laptop: {}, consola: {},
  telefon: { crop: [0, 0, 1, 0.7] },
  lingouri: { blur: 6 },
};
const out = {};
for (const [name, o] of Object.entries(jobs)) {
  let img = sharp(`${src}/${name}.jpg`).rotate();
  let { width: W, height: H } = await img.metadata();
  if (o.crop) { const [x, y, w, h] = o.crop; img = sharp(await img.extract({ left: Math.round(W * x), top: Math.round(H * y), width: Math.round(W * w), height: Math.round(H * h) }).toBuffer()); ({ width: W, height: H } = await img.metadata()); }
  if (o.blur) img = sharp(await img.blur(o.blur).toBuffer());
  const graded = await img
    .modulate({ saturation: 0.85, brightness: 0.94 })
    .composite([{ input: { create: { width: W, height: H, channels: 4, background: { r: 120, g: 84, b: 30, alpha: 0.18 } } }, blend: "soft-light" }])
    .toBuffer();
  for (const w of widths) { if (w > W) continue; await sharp(graded).resize({ width: w }).webp({ quality: 70, effort: 6 }).toFile(`public/images/${name}-${w}.webp`); }
  out[name] = { w: W, h: H };
}
console.log(JSON.stringify(out));
