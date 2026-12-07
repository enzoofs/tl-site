// Estilos do protótipo "Tratado" (/labs/tratado).
// Ideia: o site como um tratado — uma coluna de leitura, notas técnicas na
// margem esquerda, papel + tinta + um único dourado. Sem textura de hexágono
// atrás do texto; nenhum movimento contínuo.

export const ESTILOS_TRATADO = `
.tr {
  background: var(--paper-alt);
  color: var(--fg);
}

/* Faixa de aviso: deixa claro que é protótipo */
.tr-aviso {
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 2px;
  text-transform: uppercase;
  text-align: center;
  padding: 10px 16px;
  background: var(--mercury-soft);
  color: var(--ink);
}

/* ---------- Prancha: nota na margem + coluna de leitura ---------- */
.tr-prancha {
  padding: var(--sp-8) var(--sp-5);
  border-top: 1px solid var(--paper-dim);
}
.tr-prancha:first-of-type { border-top: 0; }
.tr-grade {
  max-width: 1120px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 200px minmax(0, 760px);
  gap: var(--sp-6);
}
.tr-nota {
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.7;
  letter-spacing: 2px;
  text-transform: uppercase;
  color: var(--fg-soft);
  padding-top: var(--sp-1);
  border-top: 1px solid var(--fg);
  align-self: start;
  position: sticky;
  top: 88px;
}
.tr-nota strong { color: var(--gold-text); font-weight: 500; }

/* ---------- Tipografia ---------- */
.tr-h1 {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(46px, 7vw, 100px);
  line-height: 1.0;
  letter-spacing: var(--track-display);
  margin: 0 0 var(--sp-4);
}
.tr-h1 em,
.tr-h2 em {
  font-family: var(--font-italic);
  font-style: italic;
  color: var(--gold-text);
}
.tr-h2 {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(32px, 3.4vw, 46px);
  line-height: 1.1;
  letter-spacing: var(--track-display);
  margin: 0 0 var(--sp-3);
}
.tr-h3 {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 24px;
  line-height: 1.2;
  margin: 0 0 var(--sp-1);
}
.tr-texto {
  font-family: var(--font-body);
  font-size: clamp(18px, 0.6vw + 12px, 20px);
  line-height: 1.7;
  max-width: 62ch;
  margin: 0 0 var(--sp-3);
}
.tr-suave { color: var(--fg-soft); }
.tr-mono {
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.tr-link {
  color: var(--gold-text);
  text-decoration: none;
  font-family: var(--font-mono);
  font-size: 12px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
}
.tr-link:hover { text-decoration: underline; text-underline-offset: 3px; }

/* Espaço reservado para conteúdo real que falta (foto, caso, captura) */
.tr-reservado {
  border: 1px dashed var(--paper-soft);
  padding: var(--sp-4);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  color: var(--fg-soft);
}

/* ---------- Abertura ---------- */
.tr-abertura { padding-top: var(--sp-7); }
.tr-acoes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--sp-3);
  margin: var(--sp-4) 0 var(--sp-6);
}
.tr-promessas {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--sp-3);
  margin: 0;
  padding: 0;
  list-style: none;
}
.tr-promessas li { border-top: 1px solid var(--fg); padding-top: var(--sp-2); }
.tr-promessas b {
  display: block;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(30px, 3vw, 42px);
  line-height: 1;
  white-space: nowrap;
  margin-bottom: var(--sp-1);
}
.tr-fluxo { display: block; width: 100%; height: auto; margin-top: var(--sp-5); overflow: visible; }
.tr-fluxo path,
.tr-fluxo polygon {
  fill: none;
  stroke: var(--mercury);
  stroke-width: 1.2;
  stroke-dasharray: 1600;
  stroke-dashoffset: 1600;
  animation: tr-desenha 2.2s var(--ease) 0.4s forwards;
}
@keyframes tr-desenha { to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .tr-fluxo path, .tr-fluxo polygon { animation: none; stroke-dashoffset: 0; }
}

/* ---------- A conta (calculadora) ---------- */
.tr-conta {
  border: 1px solid var(--fg);
  background: var(--paper);
  padding: var(--sp-4);
}
.tr-campos {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: var(--sp-3);
  margin-bottom: var(--sp-4);
}
.tr-campo label { display: block; margin-bottom: var(--sp-1); color: var(--fg-soft); }
.tr-campo input[type="number"] {
  width: 100%;
  font-family: var(--font-display);
  font-size: 32px;
  background: transparent;
  border: 0;
  border-bottom: 1px solid var(--fg);
  padding: 4px 0;
  color: var(--fg);
}
.tr-campo input:focus-visible { outline: 2px solid var(--mercury); outline-offset: 4px; }
.tr-resultado { border-top: 1px solid var(--paper-soft); padding-top: var(--sp-3); }
.tr-numero {
  font-family: var(--font-display);
  font-size: clamp(44px, 6vw, 80px);
  line-height: 1;
  letter-spacing: var(--track-display);
  margin: 0 0 var(--sp-1);
}

/* ---------- Prova ---------- */
.tr-figura {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--sp-4);
  align-items: end;
  margin: var(--sp-4) 0 var(--sp-5);
}
.tr-figura .tr-numero { font-size: clamp(72px, 10vw, 140px); }

/* ---------- Método ---------- */
.tr-fases { list-style: none; margin: 0; padding: 0; }
.tr-fases li {
  display: grid;
  grid-template-columns: 56px 1fr;
  gap: var(--sp-2);
  padding: var(--sp-3) 0;
  border-top: 1px solid var(--paper-soft);
}
.tr-fases .tr-num { font-family: var(--font-mono); font-size: 12px; color: var(--gold-text); padding-top: 8px; }

/* ---------- Quem faz ---------- */
.tr-pessoas { display: grid; grid-template-columns: repeat(3, 1fr); gap: var(--sp-3); }
.tr-monograma {
  aspect-ratio: 4 / 5;
  display: grid;
  place-items: center;
  border: 1px dashed var(--paper-soft);
  font-family: var(--font-display);
  font-size: 40px;
  color: var(--fg-soft);
  margin-bottom: var(--sp-2);
}

/* ---------- Notas (blog) ---------- */
.tr-notas { list-style: none; margin: 0; padding: 0; }
.tr-notas li { border-top: 1px solid var(--paper-soft); padding: var(--sp-3) 0; }
.tr-notas a { color: var(--fg); text-decoration: none; }
.tr-notas a:hover .tr-h3 { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }

/* ---------- Conversa (único bloco escuro) ---------- */
.tr-conversa { background: var(--ink); color: var(--paper); border-top: 0; }
.tr-conversa .tr-nota { color: var(--paper-soft); border-top-color: var(--paper); }
.tr-conversa .tr-h1 em { color: var(--mercury); }
.tr-conversa .tr-suave { color: var(--paper-soft); }

/* ---------- Celular ---------- */
@media (max-width: 899px) {
  .tr-prancha { padding: var(--sp-6) var(--sp-2); }
  .tr-abertura { padding-top: var(--sp-5); }
  .tr-grade { grid-template-columns: 1fr; gap: var(--sp-3); }
  .tr-nota { position: static; }
  .tr-promessas, .tr-campos, .tr-pessoas { grid-template-columns: 1fr; }
  .tr-figura { grid-template-columns: 1fr; gap: var(--sp-1); }
  .tr-pessoas > div {
    display: grid;
    grid-template-columns: 88px 1fr;
    column-gap: var(--sp-2);
    align-items: center;
  }
  .tr-pessoas .tr-monograma {
    grid-row: span 2;
    aspect-ratio: 1;
    font-size: 28px;
    margin: 0;
  }
  .tr-pessoas .tr-h3, .tr-pessoas p { margin: 0; }
}
`;
