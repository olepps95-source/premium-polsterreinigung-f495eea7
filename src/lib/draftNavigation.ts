// Call with the existing DRAFTS_ENABLED guard; launch requires explicit approval.
export function getDraftServiceLinks(draftsEnabled: boolean) {
  return draftsEnabled ? [{
    label: "Gebäudereinigung",
    description: "Wohnungen, Häuser & Büros",
    href: "/gebaeudereinigung",
  }] : [];
}