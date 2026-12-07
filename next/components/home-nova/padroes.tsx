import { Azulejo } from "@/components/direcoes/azulejo";
import { Colmeia } from "./colmeia";

// Padrões decorativos de cada protótipo, no formato que a HomeNova espera.

/** Versão A: colmeia estática (grafite claro no papel; papel apagado no escuro) */
export function PadraoColmeia({ escuro }: { id: string; escuro?: boolean }) {
  return escuro ? (
    <Colmeia colunas={30} linhas={18} linha="rgba(239, 233, 218, 0.14)" densidade={0.04} />
  ) : (
    <Colmeia />
  );
}

/** Versão B: azulejo de linhas cor de papel sobre grafite */
export function PadraoAzulejo({ id }: { id: string; escuro?: boolean }) {
  return <Azulejo id={id} fundo="#2b2520" linha="#efe9da" />;
}
