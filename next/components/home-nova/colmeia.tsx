import { cellHash } from "@/components/ui/hex-grid";

// Padrão de hexágonos ESTÁTICO (sem JS, sem reagir ao mouse): a assinatura
// do site atual, usada só como detalhe na versão A. Algumas células ganham
// mel, sempre as mesmas (cellHash é determinístico).
const R = 22;
const W = R * Math.sqrt(3);
const H = R * 1.5;

function pontos(cx: number, cy: number, r: number): string {
  return Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 180) * (60 * i - 30);
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
}

export function Colmeia({
  colunas = 14,
  linhas = 16,
  linha = "rgba(43, 37, 32, 0.16)",
  mel = "#E0B03A",
  /** fração das células pintadas de mel (0 a 1) */
  densidade = 0.06,
}: {
  colunas?: number;
  linhas?: number;
  linha?: string;
  mel?: string;
  densidade?: number;
}) {
  const largura = colunas * W + W / 2;
  const altura = linhas * H + R / 2;
  const celulas = [];
  for (let r = 0; r < linhas; r++) {
    for (let c = 0; c < colunas; c++) {
      const cx = c * W + (r % 2 ? W / 2 : 0) + W / 2;
      const cy = r * H + R;
      const pintada = cellHash(c, r) < densidade;
      celulas.push(
        <polygon
          key={`${c}-${r}`}
          points={pontos(cx, cy, R - 1)}
          fill={pintada ? mel : "none"}
          stroke={pintada ? mel : linha}
          strokeWidth={1}
        />,
      );
    }
  }
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${largura.toFixed(0)} ${altura.toFixed(0)}`}
      preserveAspectRatio="xMidYMid slice"
      style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
    >
      {celulas}
    </svg>
  );
}
