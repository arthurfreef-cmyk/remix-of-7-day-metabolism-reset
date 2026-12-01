import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { trackMetaEvent } from "@/lib/metaPixel";

const MetaPixel = () => {
  const { pathname, search } = useLocation();

  useEffect(() => {
    // Cada visualização real de rota gera um PageView, inclusive na navegação SPA.
    trackMetaEvent("PageView");
    trackMetaEvent("ViewContent", {
      content_name: "Desafio Jejum 5 em 7",
      content_type: "product",
      content_ids: "desafio-jejum-5-em-7",
      currency: "BRL",
      value: 67,
    });

    // Evento próprio para medir quem realmente visualizou a seção da oferta.
    const offer = document.getElementById("purchase");
    if (!offer || typeof IntersectionObserver === "undefined") return;

    let sent = false;
    const observer = new IntersectionObserver(
      (entries) => {
        if (sent || !entries.some((entry) => entry.isIntersecting)) return;
        sent = true;
        trackMetaEvent("ViewOffer", {
          content_name: "Desafio Jejum 5 em 7",
          content_type: "product",
          currency: "BRL",
          value: 67,
        }, true);
        observer.disconnect();
      },
      { threshold: 0.35 },
    );

    observer.observe(offer);
    return () => observer.disconnect();
  }, [pathname, search]);

  return null;
};

export default MetaPixel;
