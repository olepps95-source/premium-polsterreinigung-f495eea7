// Draft content for the Gebäudereinigung landing page (development/preview only).
import wohnung from "@/assets/gebaeudereinigung/wohnung.webp.asset.json";
import buero from "@/assets/gebaeudereinigung/buero.webp.asset.json";
import umzug from "@/assets/gebaeudereinigung/umzug.webp.asset.json";

export { DRAFTS_ENABLED as GEBAEUDE_ENABLED } from "@/lib/draftAccess";

export type GebaeudeService = {
  id: "wohnung-haus" | "grund-umzug" | "buero-gewerbe";
  title: string;
  description: string;
  image: string;
  alt: string;
};

export type GebaeudeServiceDetail = GebaeudeService & {
  intro: string;
  groups: {
    title: string;
    text: string;
  }[];
};

export const gebaeudeServiceDetails: GebaeudeServiceDetail[] = [
  {
    id: "wohnung-haus",
    title: "Wohnungs- & Hausreinigung",
    description: "Einmalige und regelmäßige Reinigung von Wohnungen und Häusern.",
    image: wohnung.url,
    alt: "Helles, sauberes Wohnzimmer nach der Wohnungsreinigung",
    intro: "Wir stimmen die Reinigung auf Ihre Räume, Ihren Bedarf und den gewünschten Rhythmus ab. Der verbindliche Umfang wird vor der Beauftragung gemeinsam festgelegt.",
    groups: [
      {
        title: "Zimmer & Wohnbereiche",
        text: "Dazu können Staubwischen, Staubsaugen sowie die Reinigung erreichbarer Oberflächen und Böden in Wohn-, Schlaf- und Arbeitszimmern gehören.",
      },
      {
        title: "Küchen",
        text: "Mögliche Leistungen sind die Reinigung von Arbeitsflächen, erreichbaren Fronten, Spüle, Armaturen und Böden. Die Innenreinigung von Schränken oder Geräten wird separat vereinbart.",
      },
      {
        title: "Badezimmer",
        text: "Je nach Absprache reinigen wir Waschbecken, Toilette, Dusche oder Badewanne sowie Armaturen, Fliesen und Böden.",
      },
      {
        title: "Einmalig & regelmäßig",
        text: "Sie können eine einmalige Reinigung oder wiederkehrende Termine anfragen. Häufigkeit und Leistungsumfang werden individuell abgestimmt.",
      },
    ],
  },
  {
    id: "grund-umzug",
    title: "Grund- & Umzugsreinigung",
    description: "Intensive Reinigung und Reinigung vor Einzug oder Wohnungsübergabe.",
    image: umzug.url,
    alt: "Helle, leere Wohnung mit Umzugskartons",
    intro: "Bei intensiverem Reinigungsbedarf oder rund um einen Umzug legen wir den Umfang anhand der Räumlichkeiten und des tatsächlichen Zustands fest.",
    groups: [
      {
        title: "Grundreinigung",
        text: "Die intensive Reinigung kann erreichbare Oberflächen, Böden, Sanitärbereiche, Küchen und einzelne Detailarbeiten umfassen. Welche Arbeiten enthalten sind, wird vorab ausdrücklich vereinbart.",
      },
      {
        title: "Umzugsreinigung",
        text: "Wir reinigen Wohnungen und Häuser vor dem Einzug, nach dem Auszug oder vor einer Wohnungsübergabe. Böden sowie Küchen- und Sanitärbereiche werden entsprechend dem vereinbarten Umfang bearbeitet.",
      },
    ],
  },
  {
    id: "buero-gewerbe",
    title: "Büro- & Gewerbereinigung",
    description: "Individuelle Reinigungslösungen für Büros und Gewerberäume.",
    image: buero.url,
    alt: "Saubere moderne Büroräume mit Schreibtischen und Glasflächen",
    intro: "Für Unternehmen richten wir Leistungsumfang und Termine nach der Nutzung der Räume und Ihren betrieblichen Abläufen aus.",
    groups: [
      {
        title: "Reinigungsbereiche",
        text: "Je nach Objekt können Arbeitsplätze, Büros, Besprechungsräume, Flure, Küchen, Sanitäranlagen sowie erreichbare Oberflächen und Böden gereinigt werden.",
      },
      {
        title: "Unterhaltsreinigung",
        text: "Die regelmäßige Reinigung umfasst die zuvor vereinbarten Bereiche und Tätigkeiten. Umfang und Intervalle richten sich nach Nutzung und Bedarf.",
      },
      {
        title: "Individuelle Reinigungspläne",
        text: "Einmalige oder wiederkehrende Termine werden auf Ihre Abläufe und die Zugänglichkeit der Räume abgestimmt. Zusätzliche Sonderreinigungen werden separat besprochen.",
      },
    ],
  },
];

export const gebaeudeServices: GebaeudeService[] = gebaeudeServiceDetails.map(
  ({ id, title, description, image, alt }) => ({ id, title, description, image, alt }),
);

export const gebaeudeFormServices = [...gebaeudeServices.map((s) => s.title), "Sonstige Reinigung"];
export const gebaeudeFrequencies = ["Einmalig", "Wöchentlich", "Alle zwei Wochen", "Monatlich", "Nach individueller Absprache"];

export const gebaeudeFaqs = [
  ["Was kostet eine Gebäudereinigung?", "Die Kosten richten sich nach der Größe der Räumlichkeiten, dem Verschmutzungsgrad, dem gewünschten Leistungsumfang und der Reinigungshäufigkeit. Gerne erstellen wir Ihnen ein individuelles und unverbindliches Angebot."],
  ["Reinigen Sie auch private Wohnungen und Häuser?", "Ja, wir bieten individuelle Reinigungsleistungen für Wohnungen, Häuser und private Haushalte an."],
  ["Bieten Sie auch Büroreinigung an?", "Ja, wir bieten Reinigungsleistungen für Büros und gewerblich genutzte Räumlichkeiten an. Der Leistungsumfang wird individuell abgestimmt."],
  ["Ist eine regelmäßige Reinigung möglich?", "Gerne besprechen wir mit Ihnen die Möglichkeiten einer regelmäßigen Unterhaltsreinigung und passende Reinigungsintervalle."],
  ["Bringen Sie Reinigungsmittel und Arbeitsgeräte mit?", "Ja, wir bringen die für die vereinbarten Reinigungsleistungen benötigten Reinigungsmittel und Arbeitsgeräte mit."],
  ["Ist eine einmalige Grundreinigung möglich?", "Ja, neben regelmäßigen Reinigungsleistungen bieten wir auch einmalige Grundreinigungen nach individueller Absprache an."],
  ["In welchen Orten sind Sie tätig?", "Wir bieten unsere Gebäudereinigung in Chemnitz und Umgebung an. Weitere Einsatzorte sind nach individueller Absprache möglich."],
] as const;
