"use client";

import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";

// Agenda de 30 minutos (Cal.com) na home nova. Mesma conta e mesmo evento
// do CTA antigo (cta-final.tsx), agora no tema claro com as cores da B.
const CAL_LINK = "timelabs/30min";
const CAL_NAMESPACE = "agendar-30min";
const EMAIL = "contato@timelabs.com.br";

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Record<string, string> }) => void;
  }
}

export function Agenda() {
  useEffect(() => {
    let cancelado = false;
    (async () => {
      try {
        const cal = await getCalApi({ namespace: CAL_NAMESPACE });
        if (cancelado) return;
        cal("ui", {
          hideEventTypeDetails: false,
          layout: "month_view",
          theme: "light",
          cssVarsPerTheme: {
            light: { "cal-brand": "#2b2520" },
            dark: { "cal-brand": "#e0b03a" },
          },
        });
        // Conta agendamentos no Plausible (mesmo evento de antes)
        cal("on", {
          action: "bookingSuccessfulV2",
          callback: () => window.plausible?.("Booking Confirmed"),
        });
      } catch {
        // O próprio embed mostra o erro; o e-mail abaixo continua visível.
      }
    })();
    return () => {
      cancelado = true;
    };
  }, []);

  return (
    <>
      <div className="hn-agenda">
        <Cal
          namespace={CAL_NAMESPACE}
          calLink={CAL_LINK}
          style={{ width: "100%", height: "100%", overflow: "scroll" }}
          config={{ layout: "month_view", theme: "light" }}
        />
      </div>
      <p className="hn-agenda-alt">
        Prefere e-mail? <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
    </>
  );
}
