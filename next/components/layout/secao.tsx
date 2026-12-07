import { Azulejo } from "@/components/direcoes/azulejo";
import SectionReveal from "@/components/ui/section-reveal";
import Button from "@/components/ui/button";

// Seção padrão das páginas internas (visual B: fundo liso, sem hexágonos).
export function Secao({
  fundo = "var(--bg)",
  maxWidth = 1080,
  topo = false,
  id,
  children,
}: {
  fundo?: "var(--bg)" | "var(--bg-alt)";
  maxWidth?: number;
  /** sem efeito no visual B (não há mais textura); mantido para não quebrar chamadas */
  leitura?: boolean;
  /** id do bloco interno (permite regras de CSS específicas, ex.: margem no celular) */
  id?: string;
  /** true = primeira seção da página (mais respiro em cima) */
  topo?: boolean;
  children: React.ReactNode;
}) {
  return (
    <SectionReveal as="section">
      <div
        id={id}
        style={{
          position: "relative",
          isolation: "isolate",
          background: fundo,
          padding: topo
            ? "var(--sp-6) var(--sp-5) var(--sp-6)"
            : "var(--sp-7) var(--sp-5)",
        }}
      >
        <div
          style={{ position: "relative", zIndex: 1, maxWidth, margin: "0 auto" }}
        >
          {children}
        </div>
      </div>
    </SectionReveal>
  );
}

// Chamada para ação no fim da página: azulejo grafite com caixa clara
// (mesmo desenho do bloco de contato da home).
export function ChamadaFinal({
  titulo,
  texto,
  botoes,
}: {
  titulo: string;
  texto: string;
  botoes: { rotulo: string; href: string; secundario?: boolean }[];
}) {
  return (
    <SectionReveal as="section">
      <div
        className="tl-chamada"
        style={{
          position: "relative",
          isolation: "isolate",
          overflow: "hidden",
          background: "var(--ink)",
          padding: "var(--sp-8) var(--sp-5)",
        }}
      >
        <Azulejo id="tl-chamada-azulejo" fundo="#2b2520" linha="#efe9da" />
        <div
          className="tl-chamada-caixa"
          style={{
            position: "relative",
            maxWidth: 780,
            margin: "0 auto",
            background: "var(--paper-alt)",
            color: "var(--ink)",
            borderRadius: 20,
            padding: "var(--sp-6)",
          }}
        >
          <h2 className="hl-gloock hl-mid">{titulo}</h2>
          <p style={{ margin: "0 0 var(--sp-4)", lineHeight: 1.6, fontSize: 19, maxWidth: 34 * 16 }}>
            {texto}
          </p>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {botoes.map((b, i) => (
              <Button key={b.rotulo} href={b.href} variant={i === 0 ? "mercury" : "secondary"}>
                {b.rotulo}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}

// Estilos reaproveitados pelas páginas de conteúdo.
export const estiloGrade: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "var(--sp-4)",
  marginTop: "var(--sp-4)",
};

export const estiloCartao: React.CSSProperties = {
  border: "1px solid #e6e0d0",
  borderRadius: 20,
  padding: "var(--sp-4)",
  background: "#fff",
};
