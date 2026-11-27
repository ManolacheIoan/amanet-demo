// Planșă de previzualizare a pozelor sursă. node scripts/sheet.mjs <folder> <out.jpg>
import sharp from "sharp"; import fs from "node:fs";
const [D, out] = process.argv.slice(2);
const fl = fs.readdirSync(D).filter((f) => f.endsWith(".jpg")); const tiles = [];
for (const [i, f] of fl.entries()) { try { tiles.push({ input: await sharp(`${D}/${f}`).resize(400, 300, { fit: "cover" }).composite([{ input: Buffer.from(`<svg width="400" height="30"><rect width="400" height="30"/><text x="5" y="22" font-size="20" fill="#fff">${f}</text></svg>`), gravity: "south" }]).toBuffer(), left: (i % 5) * 400, top: Math.floor(i / 5) * 300 }); } catch { console.log("bad", f); } }
await sharp({ create: { width: 2000, height: 300 * Math.ceil(fl.length / 5), channels: 3, background: "#333" } }).composite(tiles).jpeg().toFile(out);
