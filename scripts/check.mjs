// Verificare cap-coadă în browser, la 4 lățimi. Folosire: node scripts/check.mjs <url-de-bază-cu-/-la-final>
import { chromium, devices } from "playwright";
const U = process.argv[2] ?? "http://localhost:4391/";
const b = await chromium.launch();
let fails = 0;
const check = (c, m) => { if (!c) fails++; console.log(`${c ? "OK  " : "FAIL"} ${m}`); };
const sizes = [
  ["mobil 375", { ...devices["iPhone 13"], viewport: { width: 375, height: 812 } }],
  ["tabletă 768", { viewport: { width: 768, height: 1024 } }],
  ["desktop 1280", { viewport: { width: 1280, height: 800 } }],
  ["desktop 1920", { viewport: { width: 1920, height: 1080 } }],
];
for (const [name, opts] of sizes) {
  const ctx = await b.newContext(opts);
  const p = await ctx.newPage();
  const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => m.type() === "error" && errs.push(m.text()));
  const bad = []; p.on("response", (r) => r.status() >= 400 && !r.url().includes("nu-exista") && bad.push(r.status() + " " + r.url()));
  await p.goto(U, { waitUntil: "networkidle" });
  console.log(`\n== ${name}`);
  const mobile = opts.viewport.width < 1280;
  const sw = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  check(sw <= 0, `fără scroll orizontal (${sw}px)`);
  check(await p.isVisible("text=Site demonstrativ realizat de Manotek — firmă fictivă"), "banda demo vizibilă");
  const hdrH = await p.evaluate(() => document.querySelector("header .bar").getBoundingClientRect().height);
  check(hdrH < 100, `header pe un singur rând (${Math.round(hdrH)}px)`);
  const hrefs = await p.$$eval('a[href*="#"]', (as) => [...new Set(as.filter((a) => new URL(a.href).pathname === location.pathname).map((a) => new URL(a.href).hash))].filter((h) => h.length > 1));
  const missing = await p.evaluate((hs) => hs.filter((h) => !document.getElementById(h.slice(1))), hrefs);
  check(missing.length === 0, `toate ancorele au țintă${missing.length ? " LIPSĂ: " + missing : ""}`);
  for (const id of ["ce-primim", "calculator", "magazin", "intrebari", "contact"]) {
    if (mobile) { await p.click('summary[aria-controls="meniu-mobil"]'); await p.click(`#meniu-mobil a[href$="#${id}"]`); }
    else await p.click(`nav[aria-label="Principal"] a[href$="#${id}"]`);
    await p.waitForTimeout(3000);
    const r = await p.evaluate((i) => ({ top: Math.round(document.getElementById(i).getBoundingClientRect().top), hb: Math.round(document.querySelector("header").getBoundingClientRect().bottom) }), id);
    const closed = mobile ? !(await p.locator("#meniu-mobil").isVisible()) : true;
    check(r.top >= r.hb - 30 && r.top < r.hb + 60 && closed, `#${id}: sub header (${r.top} vs ${r.hb})${mobile ? ", meniu închis" : ""}`);
  }
  const h = await p.evaluate(() => document.querySelector("header .bar").getBoundingClientRect().height);
  check(h < hdrH - 8, `header micșorat la scroll (${Math.round(hdrH)} → ${Math.round(h)}px)`);
  const bar = p.locator("div.fixed.bottom-0");
  if (opts.viewport.width < 768) check(await bar.isVisible() && await bar.locator("text=Sună").isVisible() && await bar.locator("text=Evaluare gratuită").isVisible(), "bara fixă jos: Sună + Evaluare gratuită");
  else check(!(await bar.isVisible()), "bara fixă jos ascunsă pe ecrane mari");

  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 40)); } });
  await p.waitForTimeout(1200);
  const imgs = await p.$$eval("img", (xs) => xs.filter((x) => x.offsetParent !== null).map((x) => ({ s: x.currentSrc, ok: x.complete && x.naturalWidth > 0, alt: x.alt })));
  const broken = imgs.filter((i) => !i.ok || !i.alt);
  check(broken.length === 0, `toate cele ${imgs.length} poze vizibile se încarcă și au alt ${broken.map((x) => x.s).join(" ")}`);

  // Calculator
  const calc = p.locator("#calculator");
  await calc.locator("label", { hasText: "22K" }).click();
  await calc.locator("input[inputmode=decimal]").fill("12,5");
  const out = await calc.locator("[aria-live]").innerText();
  check(/3\.560/.test(out) && /Valoare estimativă/.test(await calc.innerText()), `calculator 22K × 12,5 g: ${out.split("\n").slice(0, 2).join(" ")}`);
  await calc.locator("input[inputmode=decimal]").fill("500");
  check(/între 1 și 100/.test(await calc.innerText()), "calculator: greutate în afara limitelor → mesaj");

  // Magazin
  await p.click('#magazin button:has-text("Ceasuri")'); await p.waitForTimeout(700);
  const n = await p.locator("#magazin ul > li").count();
  check(n === 2, `filtru Ceasuri: ${n} produse`);
  const wa = decodeURIComponent(await p.locator('#magazin a:has-text("Întreabă de produs") >> nth=0').getAttribute("href"));
  check(wa.startsWith("https://wa.me/?text=") && wa.includes("Ceas automatic"), "WhatsApp precompletat cu produsul");
  await p.click('#magazin button:has-text("Toate")'); await p.waitForTimeout(700);
  check((await p.locator("#magazin ul > li").count()) === 12, "filtru Toate: 12 produse");

  // Formular
  const form = p.locator("#contact form");
  await form.locator("button[type=submit]").click(); await p.waitForTimeout(200);
  check((await form.locator(".field-err").count()) === 3 && (await p.evaluate(() => document.activeElement?.getAttribute("name"))) === "descriere", "formular gol: 3 erori, focus pe descriere");
  await form.locator("[name=descriere]").fill("Inel aur 18K, aprox. 4 g"); await form.locator("[name=telefon]").fill("0722 123 456"); await form.locator("[name=acord]").check();
  await form.locator("button[type=submit]").click(); await p.waitForTimeout(300);
  const fwa = decodeURIComponent(await form.locator('a:has-text("WhatsApp")').getAttribute("href"));
  check(await form.locator(".note-demo").isVisible() && fwa.includes("Inel aur 18K"), "Formspree placeholder: mesaj demo + WhatsApp precompletat");

  // FAQ
  await p.click("#intrebari summary >> nth=0");
  check(await p.locator("#intrebari details >> nth=0").evaluate((d) => d.open) && (await p.locator("#intrebari details").count()) === 8, "FAQ: 8 întrebări, acordeonul se deschide");
  check(await p.$$eval("a[target=_blank]", (as) => as.every((a) => /noopener/.test(a.rel))), "linkuri externe cu rel=noopener");
  check((await p.locator('a[href="https://anpc.ro"]').count()) > 0 && (await p.locator('a[href="https://ec.europa.eu/consumers/odr"]').count()) > 0, "link ANPC și SOL");
  check(await p.evaluate(() => JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)["@type"] === "PawnShop"), "schema.org PawnShop");

  for (const [path, t] of [["confidentialitate/", "confidențialitate"], ["cookies/", "cookies"], ["termeni/", "Termeni"]]) {
    const r = await p.goto(U + path, { waitUntil: "networkidle" });
    const title = await p.title();
    check(r.status() === 200 && title.includes(t) && (await p.isVisible("text=Site demonstrativ realizat de Manotek")) && (await p.isVisible("text=Text exemplu — de verificat")), `/${path}: 200, „${title}”, bandă demo, marcaj exemplu`);
  }
  const r404 = await p.goto(U + "nu-exista/");
  check(r404.status() === 404 && (await p.title()).includes("Pagina nu există"), "404 personalizat");
  check(errs.filter((e) => !/404/.test(e)).length === 0, `fără erori în consolă ${errs.filter((e) => !/404/.test(e)).join(" | ")}`);
  check(bad.length === 0, `fără resurse lipsă ${bad.join(" | ")}`);
  await ctx.close();
}
for (const f of ["sitemap.xml", "robots.txt", "og.jpg", "icon.svg", "apple-icon.png"]) { const r = await fetch(U + f); check(r.ok, `/${f} ${r.status}`); }
console.log(`\n${fails ? fails + " PROBLEME" : "TOTUL OK"}`);
await b.close();
process.exit(fails ? 1 : 0);
