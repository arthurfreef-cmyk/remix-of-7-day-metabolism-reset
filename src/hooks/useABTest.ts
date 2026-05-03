import { useEffect, useState } from "react";

type Variant = "A" | "B";

/**
 * Lightweight 50/50 A/B test hook.
 * - Persists assignment in localStorage so the same visitor always sees the same variant.
 * - Emits events to window.dataLayer (GA4 / GTM / Meta Pixel can listen).
 * - Also logs to console so you can verify in the browser DevTools.
 *
 * Track conversions by listening for `ab_conversion` events with the same testId.
 */
export function useABTest(testId: string): Variant {
  const [variant, setVariant] = useState<Variant>("A");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const key = `ab_${testId}`;
    let v = localStorage.getItem(key) as Variant | null;
    if (v !== "A" && v !== "B") {
      v = Math.random() < 0.5 ? "A" : "B";
      localStorage.setItem(key, v);
    }
    setVariant(v);

    // Push exposure event
    // @ts-expect-error dataLayer is provided by GTM/GA when installed
    window.dataLayer = window.dataLayer || [];
    // @ts-expect-error
    window.dataLayer.push({
      event: "ab_exposure",
      ab_test: testId,
      ab_variant: v,
    });
    // eslint-disable-next-line no-console
    console.log(`[A/B] ${testId} exposure → variant ${v}`);
  }, [testId]);

  return variant;
}

/** Call when the user converts (e.g. clicks the CTA). */
export function trackABConversion(testId: string, label?: string) {
  if (typeof window === "undefined") return;
  const v = (localStorage.getItem(`ab_${testId}`) as Variant) || "A";
  // @ts-expect-error
  window.dataLayer = window.dataLayer || [];
  // @ts-expect-error
  window.dataLayer.push({
    event: "ab_conversion",
    ab_test: testId,
    ab_variant: v,
    ab_label: label || "cta_click",
  });
  // eslint-disable-next-line no-console
  console.log(`[A/B] ${testId} conversion → variant ${v} (${label || "cta_click"})`);
}