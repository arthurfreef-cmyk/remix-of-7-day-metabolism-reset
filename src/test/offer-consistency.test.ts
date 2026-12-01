import { describe, it, expect } from "vitest";
import { readFileSync } from "fs";

/**
 * Offer-consistency guard.
 *
 * Every price on this page is hand-typed in several places (hero, mini-value,
 * final offer, sticky bar, exit popup, plus the SEO/JSON-LD data Google reads).
 * Price changes have repeatedly left a stale value behind — e.g. the SEO data
 * still said R$57,90 after the offer moved to R$67,00, and the urgency line
 * announced a "next lot" of R$47,00 while the current price was already R$67,00
 * (a next price lower than today's destroys the scarcity claim).
 *
 * These tests assert the concrete values the owner stated, so the next price
 * change fails loudly instead of shipping a contradiction.
 */

const read = (file: string) => readFileSync(file, "utf8");

const OFFER_FILES = [
  "src/pages/Index.tsx",
  "src/components/ExitPopup.tsx",
  "src/components/StickyCTA.tsx",
  "index.html",
];

const CURRENT_PRICE = "67,00"; // R$ 67,00 à vista
const ANCHOR_PRICE = "197"; // R$ 197,00 riscado
const NEXT_LOT_PRICE = "97,00"; // próximo lote

// Prices that used to be the offer and must never reappear.
const STALE_PRICES = ["57,90", "57.90", "37,90", "37.90", "47,00"];

describe("offer consistency", () => {
  it("shows no stale price anywhere in the offer surfaces", () => {
    for (const file of OFFER_FILES) {
      const src = read(file);
      for (const stale of STALE_PRICES) {
        expect(src, `${file} still contains the stale price ${stale}`).not.toContain(stale);
      }
    }
  });

  it("shows the current price on every offer surface", () => {
    for (const file of OFFER_FILES) {
      expect(read(file), `${file} is missing the current price ${CURRENT_PRICE}`).toContain(
        CURRENT_PRICE,
      );
    }
  });

  it("keeps the R$197 anchor next to the current price in the components", () => {
    for (const file of OFFER_FILES.slice(0, 3)) {
      expect(read(file), `${file} is missing the ${ANCHOR_PRICE} anchor`).toContain(ANCHOR_PRICE);
    }
  });

  it("advertises a next-lot price strictly higher than the current price", () => {
    const src = read("src/pages/Index.tsx");
    const match = src.match(/Próximo lote sobe para R\$\s*(\d+)(?:,(\d{2}))?/);
    expect(match, "urgency line 'Próximo lote sobe para R$ ...' not found").not.toBeNull();

    if (!match) throw new Error("Next-lot price not found");
    const nextLot = Number(`${match[1]}.${match[2] ?? "00"}`);
    expect(nextLot, "next-lot price must be higher than today's price").toBeGreaterThan(67);
    expect(nextLot).toBe(97);
    expect(src).toContain(NEXT_LOT_PRICE);
  });

  it("publishes the same price to Google through the JSON-LD offer", () => {
    const src = read("index.html");
    const match = src.match(/"price":\s*"([\d.]+)"/);
    expect(match, "JSON-LD offer price not found").not.toBeNull();
    expect(match![1]).toBe("67.00");
  });

  it("does not publish a fabricated review rating as structured data", () => {
    // aggregateRating with invented counts is a false claim and a structured-data violation.
    const src = read("index.html");
    expect(src).not.toContain("aggregateRating");
  });
});
