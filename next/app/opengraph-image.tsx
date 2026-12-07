import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const runtime = "nodejs";

export const alt = "TimeLabs — consultoria de IA e software sob encomenda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Imagem de compartilhamento (WhatsApp, LinkedIn etc.) no visual B:
// papel claro, Bricolage pesada e condensada, faixa de azulejo à direita.
const PAPEL = "#FAF8F2";
const PAPEL_LINHA = "#EFE9DA";
const TINTA = "#2B2520";
const TINTA_SUAVE = "#6B6258";
const MEL = "#E0B03A";
const MEL_ESCURO = "#8A5F0A";

// Faixa de azulejo: mesmo desenho de components/direcoes/azulejo.tsx,
// desenhado ladrilho por ladrilho (sem <pattern>, mais seguro no gerador).
const FAIXA_X = 840;
const LADO = 90;

function Ladrilho({ x, y }: { x: number; y: number }) {
  const t = LADO;
  const m = t / 2;
  const traco = t / 24;
  return (
    <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
      <path d={`M0 ${m} Q${m / 2} ${m / 2} ${m} ${m} T${t} ${m}`} stroke={PAPEL_LINHA} strokeWidth={traco} fill="none" />
      <path d={`M${m} 0 Q${m / 2} ${m / 2} ${m} ${m} T${m} ${t}`} stroke={PAPEL_LINHA} strokeWidth={traco} fill="none" />
      <circle cx={m} cy={m} r={t / 12} fill={PAPEL_LINHA} />
      {[
        [0, 0],
        [t, 0],
        [0, t],
        [t, t],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={t / 7.2} fill={PAPEL_LINHA} />
      ))}
    </g>
  );
}

function FaixaAzulejo() {
  const largura = size.width - FAIXA_X;
  const ladrilhos = [];
  for (let y = 0; y < size.height; y += LADO) {
    for (let x = 0; x < largura; x += LADO) {
      // chamada direta: o gerador não resolve componentes dentro do <svg>
      ladrilhos.push(Ladrilho({ x, y }));
    }
  }
  return (
    <svg
      width={largura}
      height={size.height}
      viewBox={`0 0 ${largura} ${size.height}`}
      style={{ position: "absolute", top: 0, left: FAIXA_X }}
    >
      <rect width={largura} height={size.height} fill={TINTA} />
      {ladrilhos}
    </svg>
  );
}

export default async function Image() {
  const pastaFontes = join(process.cwd(), "fonts");
  const [pesada, media] = await Promise.all([
    readFile(join(pastaFontes, "BricolageGrotesque-ExtraBold-Condensed.woff")),
    readFile(join(pastaFontes, "BricolageGrotesque-Medium.woff")),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: PAPEL,
          display: "flex",
          position: "relative",
          fontFamily: "Bricolage",
        }}
      >
        <FaixaAzulejo />

        <div
          style={{
            width: FAIXA_X,
            height: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "64px 72px 60px",
          }}
        >
          {/* Marca: tımeLabs com o hexágono de mel no lugar do pingo do i */}
          <div style={{ display: "flex", alignItems: "flex-end", fontSize: 52, fontWeight: 800, color: TINTA, lineHeight: 1 }}>
            t
            <span style={{ position: "relative", display: "flex" }}>
              ı
              <svg width="11" height="11" viewBox="0 0 20 20" style={{ position: "absolute", top: 2, left: 2 }}>
                <polygon points="10,0 18.66,5 18.66,15 10,20 1.34,15 1.34,5" fill={MEL} />
              </svg>
            </span>
            meLabs
          </div>

          {/* Frase principal (a mesma da home) */}
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              color: TINTA,
              lineHeight: 0.95,
              letterSpacing: "-0.03em",
              maxWidth: 690,
            }}
          >
            A gente tira o trabalho repetitivo da sua equipe.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div
              style={{
                fontSize: 22,
                fontWeight: 500,
                color: MEL_ESCURO,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
              }}
            >
              IA e software sob encomenda · Belo Horizonte
            </div>
            <div style={{ fontSize: 24, fontWeight: 500, color: TINTA_SUAVE }}>timelabs.com.br</div>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Bricolage", data: pesada, style: "normal", weight: 800 },
        { name: "Bricolage", data: media, style: "normal", weight: 500 },
      ],
    },
  );
}
