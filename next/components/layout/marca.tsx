import { MARCA } from "@/lib/marca";

/** Logo da TimeLabs (ampulheta + nome). A cor vem do texto em volta; o mel é fixo. */
export function Marca({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox={MARCA.viewBox} aria-hidden="true" focusable="false">
      <path d={MARCA.estrutura} fill="currentColor" />
      <path d={MARCA.mel} fill="var(--mercury)" />
      <path d={MARCA.nome} fill="currentColor" />
    </svg>
  );
}
