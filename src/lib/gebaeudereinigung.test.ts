import { describe, it, expect } from "vitest";
import { isValidPhoneOrEmail } from "./gebaeudereinigung";

describe("isValidPhoneOrEmail", () => {
  it("accepts phone numbers", () => {
    expect(isValidPhoneOrEmail("+49 163 6986317")).toBe(true);
    expect(isValidPhoneOrEmail("0163 6986317")).toBe(true);
    expect(isValidPhoneOrEmail("0911 123456")).toBe(true);
    expect(isValidPhoneOrEmail("+49 (0) 163 / 6986317")).toBe(true);
  });

  it("accepts email addresses", () => {
    expect(isValidPhoneOrEmail("olep.ps95@gmail.com")).toBe(true);
    expect(isValidPhoneOrEmail("info@reinwerk-service.de")).toBe(true);
  });

  it("rejects empty or invalid input", () => {
    expect(isValidPhoneOrEmail("")).toBe(false);
    expect(isValidPhoneOrEmail("   ")).toBe(false);
    expect(isValidPhoneOrEmail("12345")).toBe(false);
    expect(isValidPhoneOrEmail("abc")).toBe(false);
    expect(isValidPhoneOrEmail("a@b")).toBe(false);
    expect(isValidPhoneOrEmail("a@b.c")).toBe(false);
    expect(isValidPhoneOrEmail("a b@c.de")).toBe(false);
    expect(isValidPhoneOrEmail("a@b@c.de")).toBe(false);
  });
});
