/**
 * TOT conținutul site-ului. Firmă FICTIVĂ — date demonstrative.
 * Orice text între paranteze drepte, ex. „[exemplu]” sau „[de completat]”, apare pe site ca etichetă vizibilă,
 * ca să nu poată fi confundat cu o informație reală. Înlocuiește-le cu datele reale (sau șterge parantezele).
 */
import type { StockKey } from "./images";
import type { ArtKey } from "@/components/Art";

export const site = {
  nume: "Aurum Amanet",
  slogan: "Amanet și bijuterii, Tecuci",
  descriere: "Casă de amanet în Tecuci: împrumuturi pe aur, bijuterii, ceasuri, telefoane și electronice. Evaluare gratuită, fără obligații.",
  adresa: { strada: "Str. Exemplu nr. 5", localitate: "Tecuci", judet: "Județul Galați", tara: "RO", text: "Str. Exemplu nr. 5, Tecuci, jud. Galați" },
  telefon: { afisat: "07XX XXX XXX", href: "tel:+40700000000" }, // placeholder
  email: "contact@exemplu.ro", // placeholder
  // WhatsApp: pune numărul real în format internațional fără „+” (ex. "40722123456"). Gol = alegi contactul în WhatsApp.
  whatsapp: "",
  formspree: "https://formspree.io/f/[de-completat]", // endpoint placeholder: formularul arată un mesaj demo
  program: [
    { zile: "Luni – Vineri", ore: "9:00 – 19:00" },
    { zile: "Sâmbătă", ore: "9:00 – 14:00" },
    { zile: "Duminică", ore: "Închis" },
  ],
  programNota: "Program [exemplu]",
  harta: {
    embed: "https://www.google.com/maps?q=Tecuci,+Galati&z=14&output=embed",
    link: "https://www.google.com/maps/search/?api=1&query=Tecuci%2C+Galati",
  },
  legal: {
    firma: "[Denumire SRL — de completat]",
    cui: "CUI: [de completat]",
    regCom: "Nr. Reg. Com.: [de completat]",
    registru: "Nr. înregistrare registrul instituțiilor financiare nebancare / Registrul special: [de completat]",
  },
  recenzii: {
    nota: "[exemplu] 4,8",
    numar: "[exemplu] recenzii",
    link: "https://www.google.com/maps/search/?api=1&query=amanet+Tecuci",
  },
};

export const nav = [
  { href: "#ce-primim", label: "Ce primim" },
  { href: "#calculator", label: "Calculator" },
  { href: "#cum-functioneaza", label: "Cum funcționează" },
  { href: "#magazin", label: "Magazin" },
  { href: "#cumparam-aur", label: "Cumpărăm aur" },
  { href: "#intrebari", label: "Întrebări" },
  { href: "#contact", label: "Contact" },
];

export type Media = { foto: StockKey } | { art: ArtKey };

export const categorii: {
  id: string; titlu: string; detaliu: string; media: Media; acceptam: string[]; conditii: string[];
}[] = [
  {
    id: "aur", titlu: "Aur și bijuterii", detaliu: "14K, 18K, 22K", media: { foto: "inel" },
    acceptam: ["Inele, verighete, lănțișoare", "Brățări, cercei, pandantive", "Monede și lingouri"],
    conditii: ["Titlul se verifică în unitate", "Pot fi și bijuterii rupte sau desperecheate"],
  },
  {
    id: "argint", titlu: "Argint", detaliu: "bijuterii și obiecte", media: { foto: "argint" },
    acceptam: ["Bijuterii din argint", "Tacâmuri și obiecte marcate", "Monede de argint"],
    conditii: ["Obiectele se cântăresc fără pietre", "Marcajul ajută, dar nu e obligatoriu"],
  },
  {
    id: "ceasuri", titlu: "Ceasuri de valoare", detaliu: "mecanice și automatice", media: { art: "ceas" },
    acceptam: ["Ceasuri mecanice și automatice", "Ceasuri cu carcasă din aur", "Ceasuri de colecție"],
    conditii: ["Funcțional", "Cutia și actele cresc valoarea estimată"],
  },
  {
    id: "telefoane", titlu: "Telefoane și tablete", detaliu: "modele recente", media: { foto: "telefon" },
    acceptam: ["Smartphone-uri", "Tablete", "Ceasuri inteligente"],
    conditii: ["Funcțional, fără blocare de cont", "Cu încărcător", "Ecran fără fisuri majore"],
  },
  {
    id: "laptopuri", titlu: "Laptopuri și electronice", detaliu: "de birou și gaming", media: { foto: "laptop" },
    acceptam: ["Laptopuri", "Monitoare și televizoare", "Boxe și căști"],
    conditii: ["Funcțional", "Cu încărcător sau alimentator", "Resetat sau pregătit de resetare"],
  },
  {
    id: "console", titlu: "Console și echipamente foto", detaliu: "cu accesorii", media: { foto: "consola" },
    acceptam: ["Console de jocuri", "Aparate foto și obiective", "Drone și camere video"],
    conditii: ["Funcțional", "Cu controler, încărcător sau acumulator"],
  },
  {
    id: "scule", titlu: "Scule electrice", detaliu: "profesionale și de hobby", media: { art: "scule" },
    acceptam: ["Bormașini și autofiletante", "Polizoare și fierăstraie", "Truse cu acumulatori"],
    conditii: ["Funcțional", "Cu acumulator și încărcător, dacă e cazul"],
  },
];

/** Calculator: valori ORIENTATIVE pe gram, în lei. Schimbă-le aici. */
export const calculator = {
  titluri: [
    { id: "14K", puritate: "585‰", leiPeGram: 180 },
    { id: "18K", puritate: "750‰", leiPeGram: 235 },
    { id: "22K", puritate: "916‰", leiPeGram: 285 },
  ],
  gramaj: { min: 1, max: 100, implicit: 10 },
  eticheta: "[exemplu]",
  nota: "Valoare estimativă. Suma exactă se stabilește în unitate, după evaluare. Costul total se comunică înainte de semnare.",
  costuri: [
    { label: "Dobândă", valoare: "[de completat]" },
    { label: "DAE", valoare: "[de completat]" },
  ],
};

export const pasi = [
  { titlu: "Vii cu bunul și actul de identitate", text: "Fără programare. Ne spui ce ai adus și de ce sumă ai nevoie." },
  { titlu: "Evaluare gratuită", text: "Cântărim și verificăm bunul în fața ta. Îți spunem suma și costul total. Nu ești obligat să accepți." },
  { titlu: "Primești banii pe loc", text: "Semnezi contractul, primești banii și o copie a contractului. Bunul intră în seif." },
  { titlu: "Răscumperi sau prelungești", text: "La termen, achiți împrumutul și costul și îți iei bunul. Sau prelungești contractul." },
];

export const rascumparare = {
  intro: "Bunul tău rămâne al tău. Îl păstrăm în siguranță până îl răscumperi.",
  puncte: [
    { titlu: "Răscumpărare", text: "Vii cu contractul și actul de identitate, achiți suma împrumutată și costul aferent și primești bunul înapoi, în aceeași stare.", termen: "Termen contract: [de completat]" },
    { titlu: "Răscumpărare mai devreme", text: "Poți răscumpăra oricând înainte de termen. Costul se calculează conform contractului.", termen: "Mod de calcul: [de completat]" },
    { titlu: "Prelungire", text: "Dacă ai nevoie de mai mult timp, poți prelungi contractul achitând costul pentru perioada trecută.", termen: "Cost prelungire: [de completat]" },
    { titlu: "Perioadă de grație", text: "După termen, mai ai un număr de zile în care poți răscumpăra sau prelungi.", termen: "Zile de grație: [de completat]" },
  ],
  costuri: ["Dobândă: [de completat]", "DAE: [de completat]", "Taxe și comisioane: [de completat]"],
};

export type Produs = { id: string; nume: string; categorie: "Bijuterii" | "Telefoane" | "Electronice" | "Ceasuri"; stare: string; pret: string; media: Media };
export const filtre = ["Toate", "Bijuterii", "Telefoane", "Electronice", "Ceasuri"] as const;
export const produse: Produs[] = [
  { id: "p1", nume: "Inel din aur 14K", categorie: "Bijuterii", stare: "Foarte bună", pret: "[exemplu] 1.250 lei", media: { foto: "inel" } },
  { id: "p2", nume: "Lănțișor și cercei din aur", categorie: "Bijuterii", stare: "Ca nou", pret: "[exemplu] 2.100 lei", media: { foto: "lant" } },
  { id: "p3", nume: "Brățară cu pietre", categorie: "Bijuterii", stare: "Foarte bună", pret: "[exemplu] 3.400 lei", media: { foto: "bratara" } },
  { id: "p4", nume: "Inel din argint lucrat", categorie: "Bijuterii", stare: "Bună", pret: "[exemplu] 290 lei", media: { foto: "argint" } },
  { id: "p5", nume: "Smartphone 128 GB", categorie: "Telefoane", stare: "Foarte bună", pret: "[exemplu] 1.400 lei", media: { foto: "telefon" } },
  { id: "p6", nume: "Tabletă 10 inch", categorie: "Telefoane", stare: "Bună", pret: "[exemplu] 650 lei", media: { art: "tableta" } },
  { id: "p7", nume: "Laptop 15 inch", categorie: "Electronice", stare: "Foarte bună", pret: "[exemplu] 1.900 lei", media: { foto: "laptop" } },
  { id: "p8", nume: "Consolă de jocuri cu controler", categorie: "Electronice", stare: "Ca nouă", pret: "[exemplu] 1.700 lei", media: { foto: "consola" } },
  { id: "p9", nume: "Aparat foto cu obiectiv", categorie: "Electronice", stare: "Bună", pret: "[exemplu] 1.150 lei", media: { art: "camera" } },
  { id: "p10", nume: "Bormașină cu acumulator", categorie: "Electronice", stare: "Bună", pret: "[exemplu] 380 lei", media: { art: "scule" } },
  { id: "p11", nume: "Ceas automatic, oțel", categorie: "Ceasuri", stare: "Foarte bună", pret: "[exemplu] 980 lei", media: { art: "ceas" } },
  { id: "p12", nume: "Ceas de buzunar, aurit", categorie: "Ceasuri", stare: "Bună", pret: "[exemplu] 540 lei", media: { art: "buzunar" } },
];

export const cumparamAur = {
  intro: "Nu vrei împrumut? Cumpărăm aurul direct. Primești banii pe loc, după cântărire în fața ta.",
  preturi: [
    { titlu: "14K", pret: "[exemplu] 200 lei/g" },
    { titlu: "18K", pret: "[exemplu] 260 lei/g" },
    { titlu: "22K", pret: "[exemplu] 315 lei/g" },
  ],
  nota: "Prețuri orientative. Prețul zilei se afișează în unitate și se confirmă după verificarea titlului.",
  puncte: ["Bijuterii întregi, rupte sau desperecheate", "Monede și lingouri", "Plata pe loc, numerar sau transfer [de completat]"],
};

export const deCeNoi = [
  { icon: "scale", titlu: "Evaluare transparentă", text: "Cântărim pe cântar certificat, în fața ta. Vezi greutatea și titlul, nu doar suma." },
  { icon: "banknote", titlu: "Bani pe loc", text: "Dacă ești de acord cu evaluarea, primești banii în aceeași vizită." },
  { icon: "eye-off", titlu: "Confidențialitate", text: "Discuția rămâne între noi. Datele tale se folosesc doar pentru contract." },
  { icon: "vault", titlu: "Păstrate în seif, asigurate", text: "Bunurile stau în seif, sigilate și asigurate, până le răscumperi. Asigurător: [de completat]" },
] as const;

export const acte = {
  nota: "Orientativ",
  lista: [
    "Act de identitate valabil (buletin, carte de identitate sau pașaport)",
    "Pentru electronice: factura sau cutia, dacă le ai",
    "Încărcătorul sau accesoriile bunului",
    "Pentru răscumpărare: contractul și actul de identitate",
  ],
};

export const intrebari = [
  { q: "Ce se întâmplă dacă nu răscumpăr bunul?", a: "După termenul din contract și perioada de grație, bunul poate fi scos la vânzare. Nu datorezi nimic în plus peste ce scrie în contract. Te sfătuim să ne suni înainte de termen: de multe ori, o prelungire e soluția mai bună." },
  { q: "Pot prelungi contractul?", a: "Da. Achiți costul pentru perioada trecută și contractul se prelungește. Poți face asta în unitate, cu contractul și actul de identitate." },
  { q: "Cum se stabilește valoarea împrumutului?", a: "Pentru aur contează greutatea și titlul (14K, 18K, 22K), verificate pe loc. Pentru electronice contează modelul, starea și accesoriile. Suma se comunică înainte de orice semnătură." },
  { q: "Ce acte îmi trebuie?", a: "Un act de identitate valabil. Pentru electronice ajută factura sau cutia, dar nu sunt mereu obligatorii." },
  { q: "Pot răscumpăra mai devreme?", a: "Da, oricând înainte de termen. Costul se calculează conform contractului, de regulă pentru perioada în care ai avut împrumutul." },
  { q: "Evaluarea mă obligă la ceva?", a: "Nu. Evaluarea e gratuită. Poți pleca liniștit cu bunul dacă suma nu ți se potrivește." },
  { q: "Bunul meu e în siguranță?", a: "Bunurile primite se sigilează, se înregistrează pe contract și se păstrează în seif, asigurate, până la răscumpărare." },
  { q: "Pot amaneta un telefon blocat în cont?", a: "Nu. Telefonul trebuie să fie funcțional și deblocat din contul de cloud, ca să poată fi verificat și păstrat în siguranță." },
];
export const intrebariNota = "Informațiile au caracter general. Condițiile exacte sunt în contract.";
