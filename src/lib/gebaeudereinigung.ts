// Draft content for the Gebäudereinigung landing page (development/preview only).
import wohnung from "@/assets/gebaeudereinigung/wohnung.webp.asset.json";
import buero from "@/assets/gebaeudereinigung/buero.webp.asset.json";
import kueche from "@/assets/gebaeudereinigung/kueche.webp.asset.json";
import umzug from "@/assets/gebaeudereinigung/umzug.webp.asset.json";

export { DRAFTS_ENABLED as GEBAEUDE_ENABLED } from "@/lib/draftAccess";

// The draft inquiry form has one required contact field that accepts either a
// phone number or an email address.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9][0-9\s()/.-]{4,19}$/;

export function isValidPhoneOrEmail(value: string): boolean {
  const input = value.trim();
  if (!input) return false;
  if (input.includes("@")) return EMAIL_PATTERN.test(input);
  const digits = input.replace(/\D/g, "");
  return PHONE_PATTERN.test(input) && digits.length >= 6 && digits.length <= 15;
}

export type GebaeudeServiceId = "wohnung-haus" | "grundreinigung" | "umzugsreinigung" | "buero-gewerbe";

export type GebaeudeService = {
  id: GebaeudeServiceId;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type GebaeudeServiceDetail = GebaeudeService & {
  intro?: string;
  typicalServices?: string[];
  subsections?: {
    title: "Grundreinigung" | "Umzugsreinigung";
    text: string;
  }[];
  separateAgreement?: string;
  closingNote?: string;
  quote: {
    title: string;
    text: string;
    hint?: string;
  };
};

export const gebaeudeServiceDetails: GebaeudeServiceDetail[] = [
  {
    id: "wohnung-haus",
    title: "Wohnungs- & Hausreinigung",
    description: "Einmalige und regelmäßige Reinigung von Wohnungen und Häusern.",
    image: wohnung.url,
    alt: "Beispielbild: helles Wohnzimmer mit Sofa und gepflegten Oberflächen",
    intro: "Standardreinigung für Ihr Zuhause – einmalig oder regelmäßig.",
    typicalServices: [
      "Wohnzimmer: Frei zugängliche Oberflächen, Tische und Fensterbänke abwischen. Böden saugen und je nach Belag wischen.",
      "Schlafzimmer: Frei zugängliche Ablagen und Spiegel abwischen. Böden saugen und je nach Belag wischen.",
      "Küche: Arbeitsflächen, erreichbare Schrankfronten, Spüle, Armaturen und den Boden reinigen.",
      "Bad: Waschbecken, Armaturen, Spiegel, WC und Dusche oder Badewanne reinigen. Den Boden wischen.",
    ],
    separateAgreement: "Fensterreinigung, Heizkörperreinigung und die Reinigung von Küchengeräten sind in der Standardreinigung nicht enthalten. Diese Leistungen sowie die Innenreinigung von Schränken vereinbaren wir individuell.",
    closingNote: "Den genauen Leistungsumfang halten wir im Angebot fest.",
    quote: {
      title: "Was kostet die Reinigung?",
      text: "Der Preis richtet sich nach der Wohnfläche, dem Reinigungsaufwand, der gewünschten Reinigungshäufigkeit und möglichen Zusatzleistungen. Die Kosten werden individuell berechnet.",
      hint: "Ihr Angebot ist kostenlos und unverbindlich.",
    },
  },
  {
    id: "grundreinigung",
    title: "Grundreinigung",
    description: "Intensive, gründliche Reinigung bei stärkerer Verschmutzung.",
    image: kueche.url,
    alt: "Beispielbild: helle Küche mit Arbeitsflächen und Schrankfronten",
    intro: "Intensive Reinigung für Wohnungen und Häuser, zum Beispiel bei stärkeren Verschmutzungen oder nach längerem Leerstand.",
    typicalServices: [
      "Wohnzimmer: Frei zugängliche Regale, Möbeloberflächen und Fensterbänke gründlich reinigen. Böden und Fußleisten reinigen, auch unter Möbeln, soweit zugänglich.",
      "Schlafzimmer: Nachttische, Schrankfronten, Bettrahmen und Spiegel reinigen. Böden und Fußleisten gründlich reinigen.",
      "Küche: Arbeitsflächen, erreichbare Schrankfronten, Spüle und Armaturen gründlich reinigen. Fettablagerungen am Kochfeld und an der Küchenrückwand behandeln.",
      "Bad: Waschbecken, WC, Spiegel und Armaturen gründlich reinigen. Kalk- und Seifenablagerungen in der Dusche oder Badewanne behandeln. Böden und Wandfliesen im vereinbarten Bereich reinigen.",
    ],
    separateAgreement: "Die Reinigung von Küchengeräten, Heizkörpern, Fenstern und Polstermöbeln ist nicht automatisch in der Grundreinigung enthalten. Diese Zusatzleistungen vereinbaren wir individuell.",
    closingNote: "Den genauen Leistungsumfang halten wir im Angebot fest.",
    quote: {
      title: "Was kostet die Grundreinigung?",
      text: "Der Preis richtet sich nach der Fläche, dem Verschmutzungsgrad, dem Reinigungsaufwand und möglichen Zusatzleistungen. Die Kosten werden individuell berechnet.",
      hint: "Ihr Angebot ist kostenlos und unverbindlich.",
    },
  },
  {
    id: "umzugsreinigung",
    title: "Umzugsreinigung",
    description: "Reinigung vor dem Einzug, nach dem Auszug oder vor der Übergabe.",
    image: umzug.url,
    alt: "Beispielbild: helle, leere Wohnung mit Umzugskartons",
    intro: "Für Einzug, Auszug und Wohnungsübergabe.",
    typicalServices: [
      "Leere Räume: Böden, Fußleisten und Oberflächen reinigen.",
      "Küche: Arbeitsflächen, Spüle und Fronten reinigen.",
      "Bad: Waschbecken, WC, Dusche oder Badewanne reinigen.",
    ],
    separateAgreement: "Fenster sowie die Innenreinigung von Schränken und Geräten vereinbaren wir separat.",
    quote: {
      title: "Reinigungs- oder Übergabetermin",
      text: "Der Preis richtet sich nach dem Reinigungsumfang, dem Arbeitsaufwand und möglichen Zusatzleistungen. Daher wird der Preis individuell vereinbart.",
      hint: "Ihr Angebot ist kostenlos und unverbindlich.",
    },
  },
  {
    id: "buero-gewerbe",
    title: "Büro- & Gewerbereinigung",
    description: "Individuelle Reinigungslösungen für Büros und Gewerberäume.",
    image: buero.url,
    alt: "Beispielbild: moderne Büroräume mit Schreibtischen und Glasflächen",
    typicalServices: [
      "Büros, Arbeitsplätze und Besprechungsräume.",
      "Böden, Oberflächen, Küchen und Sanitärbereiche.",
      "Regelmäßige Unterhaltsreinigung nach vereinbartem Zeitplan.",
    ],
    quote: {
      title: "Individuelles Angebot für Ihr Unternehmen",
      text: "Die Kosten werden individuell auf Grundlage Ihrer Räumlichkeiten, des Reinigungsumfangs und der gewünschten Reinigungsintervalle kalkuliert.",
      hint: "Ihr Angebot ist kostenlos und unverbindlich.",
    },
  },
];

export const gebaeudeServices: GebaeudeService[] = gebaeudeServiceDetails.map(
  ({ id, title, description, image, alt }) => ({ id, title, description, image, alt }),
);

export const gebaeudeFormServices = [
  "Wohnungs- & Hausreinigung",
  "Grundreinigung",
  "Umzugsreinigung",
  "Büro- & Gewerbereinigung",
  "Sonstige Reinigung",
];
export const gebaeudeFrequencies = ["Einmalig", "Wöchentlich", "Alle zwei Wochen", "Monatlich", "Nach individueller Absprache"];

export const gebaeudeFaqs = [
  ["Was kostet eine Gebäudereinigung?", "Die Kosten richten sich nach der Größe der Räumlichkeiten, dem Verschmutzungsgrad, dem gewünschten Leistungsumfang und der Reinigungshäufigkeit. Gerne erstellen wir Ihnen ein individuelles und unverbindliches Angebot."],
  ["Reinigen Sie auch private Wohnungen und Häuser?", "Ja, wir bieten individuelle Reinigungsleistungen für Wohnungen, Häuser und private Haushalte an."],
  ["Bieten Sie auch Büroreinigung an?", "Ja, wir bieten Reinigungsleistungen für Büros und gewerblich genutzte Räumlichkeiten an. Der Leistungsumfang wird individuell abgestimmt."],
  ["Ist eine regelmäßige Reinigung möglich?", "Gerne besprechen wir mit Ihnen die Möglichkeiten einer regelmäßigen Unterhaltsreinigung und passende Reinigungsintervalle."],
  ["Bringen Sie Reinigungsmittel und Arbeitsgeräte mit?", "Ja, wir bringen die für die vereinbarten Reinigungsleistungen benötigten Reinigungsmittel und Arbeitsgeräte mit."],
  ["Ist eine einmalige Grundreinigung möglich?", "Ja, neben regelmäßigen Reinigungsleistungen bieten wir auch einmalige Grundreinigungen nach individueller Absprache an."],
  ["In welchen Orten sind Sie tätig?", "Unser Unternehmenssitz ist in Chemnitz. Wir bieten Gebäudereinigung in Chemnitz und Umgebung an; Dresden und Leipzig gehören ebenfalls zu unserem Einsatzgebiet. Einsätze dort stimmen wir individuell mit Ihnen ab."],
] as const;
