import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import { SITE_URL } from "@/lib";
import { DemoBand } from "@/components/Header";
import { MotionRoot } from "@/components/Reveal";

// next/font descarcă fonturile la build și le servește de pe același domeniu.
const manrope = Manrope({ subsets: ["latin", "latin-ext"], variable: "--font-manrope", display: "swap" });
const bodoni = Bodoni_Moda({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], style: ["normal", "italic"], variable: "--font-bodoni", display: "swap" });

const title = "Amanet Tecuci — bani pe loc pe aur și electronice | Aurum Amanet (demo)";
const description = "Amanet Tecuci și amanet aur Galați: împrumut pe loc pe bijuterii din aur, argint, ceasuri, telefoane și laptopuri. Evaluare gratuită, fără obligații. Site demonstrativ, firmă fictivă.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL + "/"),
  title: { default: title, template: "%s | Aurum Amanet Tecuci (demo)" },
  description,
  keywords: ["amanet Tecuci", "amanet aur Galați", "casă de amanet Tecuci", "împrumut pe aur Tecuci", "cumpăr aur Tecuci", "amanet telefoane Tecuci"],
  alternates: { canonical: "./" },
  openGraph: {
    type: "website", locale: "ro_RO", siteName: "Aurum Amanet (demo)", title, description, url: "./",
    images: [{ url: "og.jpg", width: 1200, height: 630, alt: "Aurum Amanet, Tecuci — site demonstrativ" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["og.jpg"] },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#141414", colorScheme: "dark" };

// schema.org cu datele FICTIVE ale firmei demonstrative.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "PawnShop",
  name: site.nume,
  description: "Site demonstrativ realizat de Manotek pentru o firmă fictivă. " + site.descriere,
  url: SITE_URL + "/",
  image: SITE_URL + "/og.jpg",
  logo: SITE_URL + "/icon.svg",
  telephone: site.telefon.afisat,
  email: site.email,
  address: { "@type": "PostalAddress", streetAddress: site.adresa.strada, addressLocality: site.adresa.localitate, addressRegion: site.adresa.judet, addressCountry: site.adresa.tara },
  geo: { "@type": "GeoCoordinates", latitude: 45.8494, longitude: 27.4318 },
  areaServed: [{ "@type": "City", name: "Tecuci" }, { "@type": "AdministrativeArea", name: "Județul Galați" }],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ro" className={`${manrope.variable} ${bodoni.variable}`}>
      <body id="top" className="font-sans antialiased">
        <a href="#continut" className="skip">Sari la conținut</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <DemoBand />
        <MotionRoot>{children}</MotionRoot>
      </body>
    </html>
  );
}
