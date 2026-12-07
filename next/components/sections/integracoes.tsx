import InfiniteSlider from "@/components/ui/infinite-slider";

/* Linha 1: ferramentas que o cliente reconhece da rotina dele.
   Mix deliberado: SMB-BR (WhatsApp, Excel, Mercado Livre), enterprise
   moderno (Notion, Slack, HubSpot, Pipedrive, LinkedIn), e infra BR
   (NFe). Sinaliza que conversamos com qualquer stack. */
const tools = [
  "WhatsApp",
  "Gmail",
  "Excel",
  "Google Drive",
  "Notion",
  "Slack",
  "HubSpot",
  "Pipedrive",
  "Mercado Livre",
  "Instagram",
  "LinkedIn",
  "NFe",
] as const;

/* Linha 2: o que a TimeLabs faz com essas ferramentas.
   Verbos curtos, concretos — cada pill descreve uma automacao real. */
const actions = [
  "lê PDF de nota",
  "responde mensagem",
  "atualiza planilha",
  "extrai dados",
  "gera relatório",
  "agenda follow-up",
  "concilia pagamento",
  "avisa o time",
  "emite cobrança",
  "consolida pedidos",
  "transcreve áudio",
  "separa anexo",
] as const;

function Pill({ label }: { label: string }) {
  return (
    <span
      className="integ-pill"
      style={{
        display: "inline-block",
        border: "1px solid var(--fg)",
        padding: "10px 20px",
        fontFamily: "var(--font-mono)",
        fontSize: 12,
        letterSpacing: 2,
        textTransform: "uppercase",
        color: "var(--fg)",
        whiteSpace: "nowrap",
        marginRight: "var(--sp-2)",
        transition:
          "background 0.25s var(--ease), color 0.25s var(--ease)",
        cursor: "default",
      }}
    >
      {label}
    </span>
  );
}

export function Integracoes() {
  return (
    <section
      id="integracoes"
      className="hex-frost"
      style={{
        background: "var(--bg)",
        padding: "var(--sp-7) 0",
        textAlign: "left",
      }}
    >
      <div className="hex-frost-content">
        <div className="integ-head" style={{ padding: "0 var(--sp-5)", marginBottom: "var(--sp-5)" }}>
          <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <p className="eyebrow">Integrações</p>
          <h2 className="hl-gloock hl-mid">
            Conectamos com o que você já usa.
          </h2>
          </div>
        </div>

        {/* Row 1 — onde: ferramentas que o cliente ja usa */}
        <InfiniteSlider speed="50s" direction="left">
          {tools.map((t) => (
            <Pill key={t} label={t} />
          ))}
        </InfiniteSlider>

        <div style={{ height: "var(--sp-2)" }} />

        {/* Row 2 — o que: verbos do que a TimeLabs faz com elas */}
        <InfiniteSlider speed="55s" direction="right">
          {actions.map((a) => (
            <Pill key={a} label={a} />
          ))}
        </InfiniteSlider>
      </div>

      <style>{`
        .integ-pill:hover {
          background: var(--fg) !important;
          color: var(--bg) !important;
        }
        @media (max-width: 639px) {
          #integracoes {
            padding: var(--sp-4) 0 !important;
          }
          /* mesma margem lateral de 16px das outras seções no celular */
          .integ-head {
            padding: 0 var(--sp-2) !important;
          }
          .integ-pill {
            padding: 8px 14px !important;
            font-size: 10px !important;
            letter-spacing: 1.5px !important;
          }
        }
      `}</style>
    </section>
  );
}
