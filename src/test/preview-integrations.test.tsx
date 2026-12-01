import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import App from "@/App";

afterEach(() => {
  cleanup();
  delete window.fbq;
  vi.restoreAllMocks();
});

describe("preview tracking integration", () => {
  it("renders the real application and sends page and product events", () => {
    const pixel = vi.fn();
    window.fbq = pixel;
    render(<App />);

    expect(pixel).toHaveBeenCalledWith("track", "PageView", {});
    expect(pixel).toHaveBeenCalledWith("track", "ViewContent", {
      content_name: "Desafio Jejum 5 em 7",
      content_type: "product",
      content_ids: "desafio-jejum-5-em-7",
      currency: "BRL",
      value: 67,
    });
  });

  it("preserves the main CTA event and navigation to the offer", () => {
    const pixel = vi.fn();
    const scroll = vi.fn();
    window.fbq = pixel;
    Object.defineProperty(Element.prototype, "scrollIntoView", {
      configurable: true,
      value: scroll,
    });
    const { getAllByRole } = render(<App />);
    const [cta] = getAllByRole("button", { name: /QUERO ELIMINAR 5KG EM 7 DIAS/ });
    if (!cta) throw new Error("Main CTA missing");
    fireEvent.click(cta);

    expect(pixel).toHaveBeenCalledWith("trackCustom", "ClickPurchaseCTA", {
      content_name: "Desafio Jejum 5 em 7",
      currency: "BRL",
      value: 67,
    });
    expect(scroll).toHaveBeenCalledWith({ behavior: "smooth", block: "start" });
  });
});