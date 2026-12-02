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
});
