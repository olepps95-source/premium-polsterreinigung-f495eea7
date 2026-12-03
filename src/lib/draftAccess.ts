// Draft pages are shown only on development / Lovable preview hosts.
// Default is deny: any other host (reinwerk-service.de, *.lovable.app publish URL, Vercel) gets the 404.
const PREVIEW_HOST_PATTERNS = [
  /^localhost$/,
  /^127\.0\.0\.1$/,
  /^id-preview(-\d+)?--[a-z0-9-]+\.lovable\.app$/,
  /^[a-z0-9-]+\.lovableproject\.com$/,
  /^preview(-\d+)?--[a-z0-9-]+\.lovable\.app$/,
];

export function isDraftHost(hostname: string): boolean {
  return PREVIEW_HOST_PATTERNS.some((re) => re.test(hostname.toLowerCase()));
}

// Single launch switch for /gebaeudereinigung. Keep false until the owner explicitly
// approves launch; flipping it opens route, navigation, indexing and hides draft notices.
export const GEBAEUDE_LAUNCHED = false;

export function isGebaeudePublic(launched: boolean, draftsEnabled: boolean): boolean {
  return launched || draftsEnabled;
}

export const DRAFTS_ENABLED =
  import.meta.env.DEV || (typeof window !== "undefined" && isDraftHost(window.location.hostname));

export const GEBAEUDE_PUBLIC = isGebaeudePublic(GEBAEUDE_LAUNCHED, DRAFTS_ENABLED);
