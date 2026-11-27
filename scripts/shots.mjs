// Capturi full-page + prima vedere la 375 / 768 / 1280 / 1920. Folosire: node scripts/shots.mjs <url> <prefix>
import { chromium, devices } from "playwright";
const [url, prefix = "shot"] = process.argv.slice(2);
const sizes = [[375, 812], [768, 1024], [1280, 800], [1920, 1080]];
const b = await chromium.launch();
for (const [w, h] of sizes) {
  const p = await b.newPage(w < 500 ? { ...devices["iPhone 13"], viewport: { width: w, height: h } } : { viewport: { width: w, height: h } });
  await p.goto(url, { waitUntil: "networkidle" });
  await p.screenshot({ path: `${prefix}-${w}-prima-vedere.jpg`, quality: 82 });
  for (let y = 0; y < 20000; y += 600) { await p.evaluate((y) => scrollTo(0, y), y); await p.waitForTimeout(60); }
  // header-ul sticky și bara mobilă: fixate sus/jos o singură dată în captura full-page
  await p.evaluate(() => { document.querySelector("header").style.position = "relative"; const m = document.querySelector("div.fixed.bottom-0"); if (m) m.style.position = "static"; scrollTo(0, 0); });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `${prefix}-${w}.jpg`, fullPage: true, quality: 78 });
  console.log("saved", `${prefix}-${w}`);
  await p.close();
}
await b.close();
