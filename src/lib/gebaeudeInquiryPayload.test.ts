import { describe, it, expect } from "vitest";
import { buildGebaeudePayload } from "./gebaeudeInquiryPayload";

describe("buildGebaeudePayload", () => {
  it("maps form fields and detects email contact", () => {
    const fd = new FormData();
    fd.set("kundentyp", "privat"); fd.set("leistung", "Grundreinigung");
    fd.set("telefon", "max@example.de"); fd.set("firma", "X"); fd.set("datenschutz", "on");
    const p = buildGebaeudePayload(fd);
    expect(p.source).toBe("gebaeudereinigung");
    expect(p.kontaktart).toBe("email");
    expect(p.firma).toBe("");
    expect(p.datenschutz).toBe(true);
  });

  it("keeps optional inquiry fields empty when only necessary information is provided", () => {
    const fd = new FormData();
    fd.set("kundentyp", "gewerbe");
    fd.set("leistung", "Büro- & Gewerbereinigung");
    fd.set("name", "Testkunde");
    fd.set("telefon", "test@example.com");
    fd.set("datenschutz", "on");

    expect(buildGebaeudePayload(fd)).toEqual({
      source: "gebaeudereinigung",
      page: "/gebaeudereinigung",
      kundentyp: "gewerbe",
      leistung: "Büro- & Gewerbereinigung",
      name: "Testkunde",
      kontakt: "test@example.com",
      kontaktart: "email",
      datenschutz: true,
      postleitzahl: "",
      flaeche: "",
      firma: "",
      nachricht: "",
    });
  });
});
