import { describe, expect, it } from "vitest";
import { getDraftServiceLinks } from "./draftNavigation";
import { isDraftHost } from "./draftAccess";

describe("Gebäudereinigung draft navigation", () => {
  it("offers the protected page in preview navigation", () => {
    for (const host of ["localhost", "id-preview--ce463d19-74b6-489d-a781-4be08845e5a1.lovable.app", "preview--polster-frische-glanz.lovable.app"]) {
      expect(getDraftServiceLinks(isDraftHost(host))).toEqual([{
        label: "Gebäudereinigung", description: "Wohnungen, Häuser & Büros", href: "/gebaeudereinigung",
      }]);
    }
  });

  it("returns no draft navigation links on production or unknown hosts", () => {
    for (const host of ["reinwerk-service.de", "www.reinwerk-service.de", "polster-frische-glanz.lovable.app", "reinwerk.vercel.app", "example.com"]) {
      expect(getDraftServiceLinks(isDraftHost(host))).toEqual([]);
    }
    expect(getDraftServiceLinks(false)).toEqual([]);
  });
});