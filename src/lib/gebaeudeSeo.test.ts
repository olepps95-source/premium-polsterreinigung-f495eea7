import { describe, expect, it } from "vitest";
import { gebaeudeRobots, gebaeudeSeo, gebaeudeStructuredData } from "./gebaeudeSeo";
import { organizationSchema } from "./organizationSchema";

describe("Gebäudereinigung draft SEO safeguards", () => {
  it("keeps both indexing and following disabled until launch", () => {
    expect(gebaeudeSeo.robots.split(/,\s*/)).toEqual(["noindex", "nofollow"]);
  });

  it("switches to index, follow only when launched", () => {
    expect(gebaeudeRobots(true)).toBe("index, follow");
    expect(gebaeudeRobots(false)).toBe("noindex, nofollow");
  });

  it("self-references the specified project domain, not its homepage", () => {
    expect(gebaeudeSeo.canonical).toBe("https://reinwerk-service.de/gebaeudereinigung");
    const service = gebaeudeStructuredData["@graph"].find((node) => node["@type"] === "Service");
    expect(service).toMatchObject({ url: gebaeudeSeo.canonical, provider: { "@id": organizationSchema["@id"] } });
  });

  it("uses the confirmed Chemnitz address without inventing branches", () => {
    const businesses = gebaeudeStructuredData["@graph"].filter((node) => "address" in node);
    expect(businesses).toHaveLength(1);
    expect(businesses[0]).toMatchObject({
      name: "ReinWerk", telephone: "+491636986317", email: "info@reinwerk-service.de",
      address: { streetAddress: "Matthesstraße 48", postalCode: "09113", addressLocality: "Chemnitz", addressCountry: "DE" },
    });
  });

  it("treats Chemnitz, Dresden and Leipzig as service areas only", () => {
    const service = gebaeudeStructuredData["@graph"].find((node) => node["@type"] === "Service");
    expect(service).toMatchObject({ areaServed: [
      { "@type": "City", name: "Chemnitz" },
      { "@type": "City", name: "Dresden" },
      { "@type": "City", name: "Leipzig" },
    ] });
    expect(service).not.toHaveProperty("address");
    expect(service).not.toHaveProperty("department");
  });
});