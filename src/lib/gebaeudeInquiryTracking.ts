import { getConsent } from "./consent";
import { isDraftHost } from "./draftAccess";
import { trackGoogleAdsConversion } from "./google-ads";
import { trackLead } from "./meta-pixel";

// Default-deny for unknown hosts; a future production domain needs explicit review.
const PRODUCTION_HOSTS = new Set([
  "reinwerk-service.de",
  "www.reinwerk-service.de",
  "polster-frische-glanz.lovable.app",
]);

export function isGebaeudeTrackingProduction(hostname: string, development: boolean): boolean {
  return !development && !isDraftHost(hostname) && PRODUCTION_HOSTS.has(hostname.toLowerCase());
}

type TrackingDependencies = {
  isProduction: () => boolean;
  hasConsent: () => boolean;
  google: () => void;
  meta: () => void;
};

/** One completion per submission. Blocked outcomes are never queued or replayed. */
export function createGebaeudeInquiryTracking(deps: TrackingDependencies) {
  const permittedAtSubmission = deps.isProduction() && deps.hasConsent();
  let completed = false;
  return (webhookSucceeded: boolean): void => {
    if (completed) return;
    completed = true;
    if (!webhookSucceeded || !permittedAtSubmission || !deps.isProduction() || !deps.hasConsent()) return;
    // Tracking failures must never turn an accepted inquiry into a failed submission.
    try { deps.google(); } catch { /* no retries or duplicate reports */ }
    if (!deps.hasConsent()) return;
    try { deps.meta(); } catch { /* no retries or duplicate reports */ }
  };
}

export function hasGebaeudeAdvertisingConsent(): boolean {
  return typeof navigator !== "undefined" &&
    !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
    getConsent() === "all";
}

export function prepareGebaeudeInquiryTracking() {
  return createGebaeudeInquiryTracking({
    isProduction: () => typeof window !== "undefined" &&
      isGebaeudeTrackingProduction(window.location.hostname, import.meta.env.DEV),
    hasConsent: hasGebaeudeAdvertisingConsent,
    // Reuse the existing successful inquiry events, as on /gewerbe.
    google: () => trackGoogleAdsConversion(),
    meta: () => trackLead(),
  });
}