// Payload for the Gebäudereinigung inquiry, matching the existing Make.com webhook shape
// (source/page + flat German keys, as used by Fensterreinigung). Not sent while the draft is in test mode.
export const GEBAEUDE_WEBHOOK_URL = "https://hook.eu1.make.com/81hzpicl2zd6d8qsoh5ki43wbw62if58";

export type GebaeudeInquiryPayload = {
  source: "gebaeudereinigung";
  page: "/gebaeudereinigung";
  kundentyp: "privat" | "gewerbe";
  leistung: string;
  postleitzahl: string;
  flaeche: string;
  name: string;
  firma: string;
  kontakt: string;
  kontaktart: "telefon" | "email";
  nachricht: string;
  datenschutz: boolean;
};

export function buildGebaeudePayload(fd: FormData): GebaeudeInquiryPayload {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const kundentyp = s("kundentyp") === "gewerbe" ? "gewerbe" : "privat";
  const kontakt = s("telefon");
  return {
    source: "gebaeudereinigung",
    page: "/gebaeudereinigung",
    kundentyp,
    leistung: s("leistung"),
    postleitzahl: s("postleitzahl"),
    flaeche: s("flaeche"),
    name: s("name"),
    firma: kundentyp === "gewerbe" ? s("firma") : "",
    kontakt,
    kontaktart: kontakt.includes("@") ? "email" : "telefon",
    nachricht: s("nachricht"),
    datenschutz: fd.get("datenschutz") != null,
  };
}
