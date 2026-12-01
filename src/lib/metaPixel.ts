type MetaPixelEventParams = Record<string, string | number | boolean>;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Envia eventos ao Meta Pixel sem quebrar a página se o bloqueador estiver ativo. */
export const trackMetaEvent = (
  eventName: string,
  params?: MetaPixelEventParams,
  custom = false,
) => {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (custom) window.fbq("trackCustom", eventName, params ?? {});
  else window.fbq("track", eventName, params ?? {});
};
