import { afterEach, describe, expect, it, vi } from "vitest";
import { createGebaeudeInquiryTracking, hasGebaeudeAdvertisingConsent, isGebaeudeTrackingProduction } from "./gebaeudeInquiryTracking";

afterEach(() => vi.unstubAllGlobals());

function setup(production = true, consent = true) {
  const state = { production, consent };
  const google = vi.fn();
  const meta = vi.fn();
  const complete = createGebaeudeInquiryTracking({
    isProduction: () => state.production,
    hasConsent: () => state.consent,
    google, meta,
  });
  return { state, google, meta, complete };
}

describe("Gebäudereinigung inquiry conversions", () => {
  it("requires the existing all choice, with GPC overriding acceptance", () => {
    const getItem = vi.fn((): string | null => "all");
    vi.stubGlobal("localStorage", { getItem });
    vi.stubGlobal("navigator", { globalPrivacyControl: false });
    expect(hasGebaeudeAdvertisingConsent()).toBe(true);
    expect(getItem).toHaveBeenCalledWith("cookie-consent");
    getItem.mockReturnValue("necessary");
    expect(hasGebaeudeAdvertisingConsent()).toBe(false);
    getItem.mockReturnValue(null);
    expect(hasGebaeudeAdvertisingConsent()).toBe(false);
    getItem.mockReturnValue("all");
    vi.stubGlobal("navigator", { globalPrivacyControl: true });
    expect(hasGebaeudeAdvertisingConsent()).toBe(false);
  });

  it("reports both existing events exactly once after successful submission", () => {
    const t = setup();
    expect(t.google).not.toHaveBeenCalled();
    expect(t.meta).not.toHaveBeenCalled();
    t.complete(true);
    t.complete(true);
    expect(t.google).toHaveBeenCalledTimes(1);
    expect(t.meta).toHaveBeenCalledTimes(1);
  });

  it("never reports failed webhook submissions", () => {
    const t = setup();
    t.complete(false);
    expect(t.google).not.toHaveBeenCalled();
    expect(t.meta).not.toHaveBeenCalled();
  });

  it("keeps events disabled in Preview even with consent", () => {
    const t = setup(false);
    t.complete(true);
    expect(t.google).not.toHaveBeenCalled();
    expect(t.meta).not.toHaveBeenCalled();
    for (const host of ["localhost", "127.0.0.1", "id-preview--ce463d19-74b6-489d-a781-4be08845e5a1.lovable.app", "preview--example.lovable.app", "test.lovableproject.com"]) {
      expect(isGebaeudeTrackingProduction(host, false)).toBe(false);
    }
    expect(isGebaeudeTrackingProduction("reinwerk-service.de", true)).toBe(false);
    expect(isGebaeudeTrackingProduction("unknown.example", false)).toBe(false);
    expect(isGebaeudeTrackingProduction("reinwerk-service.de", false)).toBe(true);
    expect(isGebaeudeTrackingProduction("polster-frische-glanz.lovable.app", false)).toBe(true);
  });

  it("requires consent at submission and never replays after later acceptance", () => {
    const t = setup(true, false);
    t.state.consent = true;
    t.complete(true);
    expect(t.google).not.toHaveBeenCalled();
    expect(t.meta).not.toHaveBeenCalled();
  });

  it("respects withdrawal while the webhook is pending", () => {
    const t = setup();
    t.state.consent = false;
    t.complete(true);
    t.state.consent = true;
    t.complete(true);
    expect(t.google).not.toHaveBeenCalled();
    expect(t.meta).not.toHaveBeenCalled();
  });

  it("isolates tracking errors without retrying either provider", () => {
    const t = setup();
    t.google.mockImplementation(() => { throw new Error("Tag failure"); });
    expect(() => t.complete(true)).not.toThrow();
    t.complete(true);
    expect(t.google).toHaveBeenCalledTimes(1);
    expect(t.meta).toHaveBeenCalledTimes(1);
  });
});