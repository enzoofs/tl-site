"use client";

import { useEffect, useMemo, useState } from "react";

// Demo da direção "Planilha": a tarefa repetitiva acontecendo à mão, célula por
// célula, até a pessoa clicar e a automação terminar as 400 linhas de uma vez.
// Dados fictícios (clientes e valores inventados para a demonstração).

const TOTAL_LINHAS = 400;
const COLUNAS = ["Pedido", "Cliente", "Valor", "Nota fiscal", "Situação"] as const;
const CLIENTES = [
  "Padaria Savassi",
  "Distribuidora Contagem",
  "Ótica Lourdes",
  "Farmácia Pampulha",
  "Auto Peças Barreiro",
  "Mercado Funcionários",
  "Papelaria Santa Tereza",
  "Clínica Serra",
] as const;
const MS_POR_CELULA = 380;
const MINUTOS_POR_LINHA = 1; // ritmo humano estimado para a demo

type Linha = readonly [string, string, string, string, string];

const reais = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

/** Gera as linhas sempre iguais (pseudo-aleatório determinístico). */
function gerarLinhas(): Linha[] {
  return Array.from({ length: TOTAL_LINHAS }, (_, i) => {
    const semente = (i * 9301 + 49297) % 233280;
    const valor = 80 + (semente % 4200) + (semente % 100) / 100;
    return [
      `#${10231 + i}`,
      CLIENTES[semente % CLIENTES.length],
      reais.format(valor),
      `${48120 + i * 3}`,
      "Lançado",
    ] as const;
  });
}

function formatarDuracao(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return h > 0 ? `${h} h ${m} min` : `${m} min`;
}

export function PlanilhaDemo() {
  const linhas = useMemo(() => gerarLinhas(), []);
  const [celulas, setCelulas] = useState(0); // células preenchidas à mão
  const [automatico, setAutomatico] = useState(false);

  // Preenchimento "à mão": uma célula por vez. Sem animação se o visitante
  // pediu menos movimento (aí mostra 3 linhas prontas, paradas).
  useEffect(() => {
    if (automatico) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const id = setTimeout(() => setCelulas(COLUNAS.length * 3), 0);
      return () => clearTimeout(id);
    }
    const id = setInterval(() => {
      setCelulas((c) => (c >= COLUNAS.length * 8 ? c : c + 1));
    }, MS_POR_CELULA);
    return () => clearInterval(id);
  }, [automatico]);

  const linhasProntas = automatico ? TOTAL_LINHAS : Math.floor(celulas / COLUNAS.length);
  const visiveis = automatico ? TOTAL_LINHAS : Math.min(8, linhasProntas + 1);
  const restante = (TOTAL_LINHAS - linhasProntas) * MINUTOS_POR_LINHA;

  const recomecar = () => {
    setAutomatico(false);
    setCelulas(0);
  };

  return (
    <div className="pa-folha-wrap">
      <div className="pa-folha" role="table" aria-label="Planilha de pedidos (demonstração)">
        <div className="pa-linha pa-cabeca" role="row">
          <span className="pa-n" aria-hidden="true" />
          {COLUNAS.map((c) => (
            <span key={c} role="columnheader">{c}</span>
          ))}
        </div>
        <div className={`pa-corpo ${automatico ? "pa-auto" : ""}`}>
          {linhas.slice(0, visiveis).map((linha, i) => (
            <div className="pa-linha" role="row" key={linha[0]}>
              <span className="pa-n" aria-hidden="true">{i + 1}</span>
              {linha.map((valor, j) => {
                const indice = i * COLUNAS.length + j;
                const preenchida = automatico || indice < celulas;
                const atual = !automatico && indice === celulas;
                return (
                  <span
                    key={j}
                    role="cell"
                    className={`${atual ? "pa-sel" : ""} ${j === 4 && preenchida ? "pa-ok" : ""}`}
                  >
                    {preenchida ? valor : ""}
                  </span>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="pa-status" aria-live="polite">
        {automatico ? (
          <p>
            <strong>400 de 400 pedidos lançados.</strong> Em menos de um segundo.
          </p>
        ) : (
          <p>
            Linha {Math.min(linhasProntas + 1, visiveis)} de {TOTAL_LINHAS}. No ritmo
            de uma pessoa, faltam <strong>{formatarDuracao(restante)}</strong>.
          </p>
        )}
        {automatico ? (
          <button type="button" className="pa-botao pa-botao-claro" onClick={recomecar}>
            Ver de novo
          </button>
        ) : (
          <button type="button" className="pa-botao" onClick={() => setAutomatico(true)}>
            Deixar a TimeLabs fazer
          </button>
        )}
      </div>
    </div>
  );
}
