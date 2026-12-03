import { organizationSchema } from "./organizationSchema";
import { GEBAEUDE_LAUNCHED } from "./draftAccess";

export const gebaeudeRobots = (launched: boolean) => (launched ? "index, follow" : "noindex, nofollow");

// Production canonical; indexing follows the single launch switch.
export const gebaeudeSeo = {
  title: "Gebäudereinigung Chemnitz | Wohnungen & Büros | ReinWerk",
  description: "ReinWerk: Wohnungs-, Büro- und Grundreinigung in Chemnitz. Auch in Dresden und Leipzig nach Absprache. Einmalig oder regelmäßig. Unverbindlich anfragen.",
  canonical: "https://reinwerk-service.de/gebaeudereinigung",
  robots: gebaeudeRobots(GEBAEUDE_LAUNCHED),
} as const;

// Keep the established business identity; do not infer branches from service areas.
// The central image URL is not verified here and CleaningService is not a
// schema.org business type, so use the supported LocalBusiness type on this draft.
const { "@context": context, "@type": _type, image: _image, ...business } = organizationSchema;
const serviceId = `${gebaeudeSeo.canonical}#service`;

export const gebaeudeStructuredData = {
  "@context": context,
  "@graph": [
    { ...business, "@type": "LocalBusiness" },
    {
      "@type": "Service",
      "@id": serviceId,
      name: "Gebäudereinigung für Privat- und Gewerbekunden",
      url: gebaeudeSeo.canonical,
      description: gebaeudeSeo.description,
      serviceType: ["Wohnungs- und Hausreinigung", "Grundreinigung", "Umzugsreinigung", "Büro- und Gewerbereinigung", "Unterhaltsreinigung"],
      provider: { "@id": organizationSchema["@id"] },
      areaServed: organizationSchema.areaServed.filter((area) => ["Chemnitz", "Dresden", "Leipzig"].includes(area.name)),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${gebaeudeSeo.canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Startseite", item: "https://reinwerk-service.de/" },
        { "@type": "ListItem", position: 2, name: "Gebäudereinigung", item: gebaeudeSeo.canonical },
      ],
    },
  ],
};