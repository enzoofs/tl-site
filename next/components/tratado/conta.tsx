"use client";

import { useState } from "react";
import Button from "@/components/ui/button";
import { LINK_AGENDAR } from "@/lib/contato";
import { Prancha } from "./prancha";

// HIPÓTESES (a confirmar com o Enzo): 48 semanas úteis no ano e custo-hora
// médio de R$ 45 (salário + encargos). O visitante pode ajustar os três valores.
const SEMANAS_UTEIS = 48;

type Campo = { rotulo: string; min: number; max: number; padrao: number };

const CAMPOS = {
  pessoas: { rotulo: "Pessoas na tarefa", min: 1, max: 500, padrao: 3 },
  horas: { rotulo: "Horas por semana, cada", min: 1, max: 40, padrao: 6 },
  custo: { rotulo: "Custo da hora (R$)", min: 10, max: 1000, padrao: 45 },
} as const satisfies Record<string, Campo>;

type Chave = keyof typeof CAMPOS;
type Valores = Record<Chave, number>;

/** Converte o texto digitado em número dentro dos limites do campo. */
function normalizar(texto: string, campo: Campo): number {
  const n = Number(texto.replace(",", "."));
  if (!Number.isFinite(n)) return campo.min;
  return Math.min(campo.max, Math.max(campo.min, Math.round(n)));
}

const reais = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});
const inteiro = new Intl.NumberFormat("pt-BR");

export function Conta() {
  const [valores, setValores] = useState<Valores>({
    pessoas: CAMPOS.pessoas.padrao,
    horas: CAMPOS.horas.padrao,
    custo: CAMPOS.custo.padrao,
  });

  const horasAno = valores.pessoas * valores.horas * SEMANAS_UTEIS;
  const custoAno = horasAno * valores.custo;

  const mudar = (chave: Chave) => (e: React.ChangeEvent<HTMLInputElement>) =>
    // objeto novo a cada mudança (sem mutar o estado)
    setValores((atual) => ({ ...atual, [chave]: normalizar(e.target.value, CAMPOS[chave]) }));

  return (
    <Prancha
      id="conta"
      nota={
        <>
          Prancha II<br />
          A conta<br />
          <strong>Ajuste os valores</strong>
        </>
      }
    >
      <h2 className="tr-h2">
        Quanto custa a tarefa que <em>uma máquina faria?</em>
      </h2>
      <p className="tr-texto tr-suave">
        Pense numa tarefa repetitiva: copiar pedido de um sistema para outro,
        conferir nota, montar planilha. Coloque os números da sua equipe.
      </p>

      <div className="tr-conta">
        <div className="tr-campos">
          {(Object.keys(CAMPOS) as Chave[]).map((chave) => (
            <div className="tr-campo" key={chave}>
              <label className="tr-mono" htmlFor={`conta-${chave}`}>
                {CAMPOS[chave].rotulo}
              </label>
              <input
                id={`conta-${chave}`}
                type="number"
                inputMode="numeric"
                min={CAMPOS[chave].min}
                max={CAMPOS[chave].max}
                value={valores[chave]}
                onChange={mudar(chave)}
              />
            </div>
          ))}
        </div>

        <div className="tr-resultado" aria-live="polite">
          <p className="tr-numero">{reais.format(custoAno)}</p>
          <p className="tr-texto" style={{ marginBottom: "var(--sp-1)" }}>
            por ano — <strong>{inteiro.format(horasAno)} horas</strong> de gente
            boa fazendo trabalho de máquina.
          </p>
          <p className="tr-mono tr-suave" style={{ margin: "0 0 var(--sp-3)" }}>
            Considera {SEMANAS_UTEIS} semanas úteis no ano.
          </p>
          <Button variant="primary" href={LINK_AGENDAR}>
            Levar essa conta para a conversa
          </Button>
        </div>
      </div>
    </Prancha>
  );
}
