"use client";

import { useMemo, useState } from "react";

// Demo da direção "Semana": a semana de trabalho como grade de blocos de 1 hora.
// O visitante diz quantas horas por semana são de tarefa repetitiva; um botão
// mostra essas horas devolvidas. HIPÓTESES: 44 h/semana, 48 semanas/ano,
// 176 h de trabalho por mês.

const DIAS = ["Seg", "Ter", "Qua", "Qui", "Sex"] as const;
const HORAS_DIA = 9; // 8h às 17h (44 h + folga na sexta)
const HORAS_SEMANA = 44;
const SEMANAS_ANO = 48;
const HORAS_MES = 176;
const MIN_REP = 1;
const MAX_REP = 30;

/** Ordem fixa e "espalhada" dos blocos que viram repetitivos. */
function ordemDosBlocos(): number[] {
  const total = DIAS.length * HORAS_DIA;
  const foraDoExpediente = DIAS.length * HORAS_DIA - 1; // última hora da sexta
  return Array.from({ length: total }, (_, i) => i).filter((i) => i !== foraDoExpediente).sort(
    (a, b) => ((a * 37) % total) - ((b * 37) % total),
  );
}

export function SemanaDemo() {
  const ordem = useMemo(() => ordemDosBlocos(), []);
  const [repetitivas, setRepetitivas] = useState(12);
  const [devolvidas, setDevolvidas] = useState(false);

  // índices (dia * HORAS_DIA + hora) marcados como repetitivos
  const marcados = useMemo(() => new Set(ordem.slice(0, repetitivas)), [ordem, repetitivas]);
  const horasAno = repetitivas * SEMANAS_ANO;
  const meses = (horasAno / HORAS_MES).toLocaleString("pt-BR", { maximumFractionDigits: 1 });

  const mudar = (e: React.ChangeEvent<HTMLInputElement>) => {
    const n = Number(e.target.value);
    // valida a entrada: só aceita inteiro dentro dos limites
    if (Number.isFinite(n)) setRepetitivas(Math.min(MAX_REP, Math.max(MIN_REP, Math.round(n))));
  };

  return (
    <div className="pb-demo">
      <div className={`pb-semana ${devolvidas ? "pb-devolvida" : ""}`} aria-hidden="true">
        {DIAS.map((dia, d) => (
          <div className="pb-dia" key={dia}>
            <span className="pb-dia-nome">{dia}</span>
            {Array.from({ length: HORAS_DIA }, (_, h) => {
              const i = d * HORAS_DIA + h;
              const fora = d === 4 && h === HORAS_DIA - 1; // sexta sai mais cedo: 44 h
              const classe = fora ? "pb-fora" : marcados.has(i) ? "pb-rep" : "";
              return <span key={h} className={`pb-hora ${classe}`} style={{ transitionDelay: `${(i % 9) * 30}ms` }} />;
            })}
          </div>
        ))}
      </div>

      <div className="pb-controles">
        <label htmlFor="pb-horas" className="pb-rotulo">
          Horas por semana em tarefa repetitiva, por pessoa: <strong>{repetitivas}</strong> de {HORAS_SEMANA}
        </label>
        <input
          id="pb-horas"
          type="range"
          min={MIN_REP}
          max={MAX_REP}
          value={repetitivas}
          onChange={mudar}
          className="pb-faixa"
        />
        <p className="pb-resultado" aria-live="polite">
          {devolvidas
            ? `${horasAno} horas por ano de volta para cada pessoa. Quase ${meses} meses de trabalho.`
            : `Em um ano são ${horasAno} horas, cerca de ${meses} meses de trabalho de máquina.`}
        </p>
        <button type="button" className="pb-botao" onClick={() => setDevolvidas((v) => !v)}>
          {devolvidas ? "Ver como é hoje" : "Ver a semana com automação"}
        </button>
      </div>
    </div>
  );
}
