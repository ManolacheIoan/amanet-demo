// Generează app/apple-icon.png (180×180) și public/og.jpg (1200×630) din monogramă + poza hero.
import sharp from "sharp";
import fs from "node:fs";
const icon = fs.readFileSync("app/icon.svg");
await sharp(icon, { density: 600 }).resize(180, 180).png().toFile("app/apple-icon.png");
const mono = `<g transform="translate(60 400) scale(2.2)" fill="none" stroke="#C8A96A" stroke-linecap="round"><circle cx="32" cy="32" r="30" stroke-width="1"/><path d="M20.5 45.5 32 15.5l11.5 30" stroke-width="1.6"/><path d="M24.6 36.6h14.8M17.6 45.5h6M40.4 45.5h6" stroke-width="1"/></g>`;
const text = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#141414"/><stop offset=".55" stop-color="#141414" stop-opacity=".85"/><stop offset="1" stop-color="#141414" stop-opacity=".1"/></linearGradient></defs>
  <rect width="1200" height="630" fill="url(#g)"/>
  <rect width="1200" height="44" fill="#5A1E24"/>
  <text x="60" y="29" font-family="Arial, Helvetica, sans-serif" font-size="19" font-weight="700" fill="#F5F0E6">Site demonstrativ realizat de Manotek — firmă fictivă</text>
  <text x="60" y="180" font-family="Didot, Bodoni 72, Georgia, serif" font-size="78" fill="#F5F0E6">Bani pe loc,</text>
  <text x="60" y="268" font-family="Didot, Bodoni 72, Georgia, serif" font-size="78" font-style="italic" fill="#C8A96A">în siguranță</text>
  <text x="60" y="335" font-family="Arial, Helvetica, sans-serif" font-size="28" fill="#A59E90">Amanet Tecuci · aur, ceasuri, electronice</text>
  ${mono}
  <text x="220" y="468" font-family="Didot, Bodoni 72, Georgia, serif" font-size="46" letter-spacing="4" fill="#F5F0E6">AURUM</text>
  <text x="222" y="505" font-family="Arial, Helvetica, sans-serif" font-size="16" letter-spacing="7" fill="#C8A96A">AMANET · TECUCI</text>
</svg>`;
await sharp("public/images/hero-1280.webp").resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: Buffer.from(text) }]).jpeg({ quality: 82 }).toFile("public/og.jpg");
console.log("ok");
