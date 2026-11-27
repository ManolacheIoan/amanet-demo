// Fotografii stock (Unsplash). Dimensiunile sunt ale fișierului prelucrat; vezi CREDITS.md.
export const WIDTHS = [480, 828, 1280, 1600] as const;
export const stock = {
  hero: { w: 1600, h: 1600, alt: "Două verighete din aur pe fundal negru, în lumină caldă" },
  inel: { w: 1600, h: 2400, alt: "Inel din aur într-o cutie neagră de bijuterii" },
  argint: { w: 1600, h: 1067, alt: "Inel din argint lucrat, pe fundal negru" },
  bratara: { w: 1600, h: 1065, alt: "Brățară cu pietre, fotografiată pe fundal negru" },
  lant: { w: 1600, h: 1066, alt: "Lănțișor și cercei din aur pe o suprafață de lemn închis" },
  lingouri: { w: 1600, h: 1067, alt: "Lingouri din aur, ușor estompate, în lumină caldă" },
  laptop: { w: 1600, h: 2842, alt: "Birou în lumină caldă cu laptop și monitor" },
  consola: { w: 1600, h: 2133, alt: "Consolă de jocuri și controler, în penumbră" },
  telefon: { w: 1600, h: 649, alt: "Detaliu cu camera unui telefon negru" },
} as const;
export type StockKey = keyof typeof stock;
