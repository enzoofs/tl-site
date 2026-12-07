// Padrão de azulejo em SVG: linhas curvas e círculos claros sobre fundo de cor.
// Usado nas direções "Conversa" (cobalto) e "Mistura" (grafite TimeLabs).
export function Azulejo({
  id,
  fundo = "#1e4fa0",
  linha = "#f4f7fc",
  tamanho = 72,
  className = "",
}: {
  /** id único na página (o <pattern> é referenciado por ele) */
  id: string;
  fundo?: string;
  linha?: string;
  /** lado do ladrilho em px */
  tamanho?: number;
  className?: string;
}) {
  const t = tamanho;
  const m = t / 2;
  return (
    <svg className={className} aria-hidden="true" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
      <defs>
        <pattern id={id} width={t} height={t} patternUnits="userSpaceOnUse">
          <rect width={t} height={t} fill={fundo} />
          <path d={`M0 ${m} Q${m / 2} ${m / 2} ${m} ${m} T${t} ${m}`} stroke={linha} strokeWidth={t / 24} fill="none" />
          <path d={`M${m} 0 Q${m / 2} ${m / 2} ${m} ${m} T${m} ${t}`} stroke={linha} strokeWidth={t / 24} fill="none" />
          <circle cx={m} cy={m} r={t / 12} fill={linha} />
          {[
            [0, 0],
            [t, 0],
            [0, t],
            [t, t],
          ].map(([cx, cy]) => (
            <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={t / 7.2} fill={linha} />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
