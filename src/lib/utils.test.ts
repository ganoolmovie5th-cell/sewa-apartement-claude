import { describe, expect, it } from "vitest";
import { cn, formatPrice, getWhatsAppUrl } from "./utils";

describe("formatPrice", () => {
  it.each([
    [0, "Rp 0"], [500, "Rp 500"], [999999, "Rp 999.999"], [150000, "Rp 150.000"],
    [1000000, "Rp 1 Jt"], [2500000, "Rp 2.5 Jt"], [28000000, "Rp 28 Jt"],
    [1960000, "Rp 2 Jt"], [1040000, "Rp 1 Jt"], [1250000, "Rp 1.3 Jt"],
  ])("%i -> %s", (n, out) => expect(formatPrice(n)).toBe(out));
  it("never prints a trailing .0", () => {
    for (let n = 1000000; n < 30000000; n += 49999) expect(formatPrice(n)).not.toMatch(/\.0 Jt/);
  });
});

describe("getWhatsAppUrl", () => {
  const text = (u: string) => new URL(u).searchParams.get("text");
  it("keeps an international number and strips formatting", () => {
    expect(getWhatsAppUrl("+62 812-3456-7890").startsWith("https://wa.me/6281234567890?")).toBe(true);
  });
  it("converts a local number starting with 0 to 62", () => {
    expect(getWhatsAppUrl("0812-3456-7890").startsWith("https://wa.me/6281234567890?")).toBe(true);
  });
  it("message override wins over apartment name", () => {
    expect(text(getWhatsAppUrl("62811", "custom", "Menteng"))).toBe("custom");
  });
  it("mentions the apartment name when given", () => {
    expect(text(getWhatsAppUrl("62811", undefined, "Menteng Park"))).toContain("*Menteng Park*");
  });
  it("falls back to the generic message", () => {
    expect(text(getWhatsAppUrl("62811"))).toMatch(/^Halo, saya tertarik/);
  });
  it("encodes special characters", () => {
    expect(getWhatsAppUrl("62811", "a&b=c #1")).toContain("text=a%26b%3Dc%20%231");
  });
});

describe("cn", () => {
  it("merges tailwind classes, last wins, drops falsy", () => {
    expect(cn("p-2", false && "x", "p-4", undefined, "text-sm")).toBe("p-4 text-sm");
  });
});
