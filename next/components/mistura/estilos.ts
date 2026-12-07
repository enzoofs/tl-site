// Estilos do protótipo "Mistura" (/labs/mistura): estrutura da direção Planilha,
// tipografia da Semana (Bricolage Grotesque), padrão de azulejo da Conversa,
// tudo na paleta TimeLabs (grafite, papel e mel).
// As classes pa-* estilizam o componente PlanilhaDemo reaproveitado.

export const ESTILOS_MISTURA = `
/* desliga grão, vinheta e fundo do site atual só nesta rota */
body::before, body::after { display: none !important; }
body { background: #faf8f2; }

.pm {
  --tl-papel: #faf8f2;
  --tl-papel-2: #efe9da;
  --tl-linha: #dfdacb;
  --tl-tinta: #2b2520;
  --tl-tinta-2: #6b6258;
  --tl-mel: #e0b03a;
  --tl-mel-suave: #f6e3a6;
  --tl-mel-escuro: #8a5f0a;
  background: var(--tl-papel);
  color: var(--tl-tinta);
  font-family: var(--pm-fonte), system-ui, sans-serif;
}
.pm-aviso { margin: 0; padding: 8px 16px; font-size: 13px; text-align: center; background: var(--tl-mel-suave); }

/* ---------- Navegação ---------- */
.pm-nav { display: flex; justify-content: space-between; align-items: center; max-width: 1320px; margin: 0 auto; padding: 20px 32px; }
.pm-marca { font-weight: 800; font-stretch: 75%; font-size: 28px; letter-spacing: -0.03em; color: var(--tl-tinta); text-decoration: none; }
.pm-marca span { color: var(--tl-mel); }
.pm-menu { display: flex; gap: 28px; align-items: center; }
.pm-menu a { color: var(--tl-tinta); text-decoration: none; font-weight: 500; }
.pm-menu a:hover { text-decoration: underline; text-underline-offset: 4px; }
.pm-menu a.pm-botao { color: var(--tl-papel); padding: 14px 22px; }
.pm-menu a.pm-botao:hover { text-decoration: none; }

/* ---------- Tipografia ---------- */
.pm-h1 { font-weight: 800; font-stretch: 75%; font-size: clamp(54px, 6.8vw, 116px); line-height: 0.88; letter-spacing: -0.045em; margin: 0 0 28px; }
.pm-h2 { font-weight: 800; font-stretch: 78%; font-size: clamp(40px, 4.8vw, 76px); line-height: 0.95; letter-spacing: -0.035em; margin: 0 0 40px; max-width: 15em; }
.pm-h3 { font-weight: 700; font-stretch: 85%; font-size: clamp(26px, 2.4vw, 34px); line-height: 1.05; letter-spacing: -0.02em; margin: 0 0 14px; }
.pm-lede { font-size: clamp(18px, 1.45vw, 22px); line-height: 1.5; max-width: 32em; margin: 0 0 32px; }
.pm-texto { font-size: 18px; line-height: 1.6; margin: 0; max-width: 34em; color: var(--tl-tinta-2); }

/* ---------- Botões ---------- */
.pm .pa-botao, .pm-botao {
  display: inline-block; border: 0; cursor: pointer; border-radius: 999px;
  background: var(--tl-tinta); color: var(--tl-papel);
  font: 600 17px/1 var(--pm-fonte), sans-serif; padding: 18px 28px; text-decoration: none;
}
.pm .pa-botao:hover, .pm-botao:hover { background: #463d36; }
.pm-botao-mel, .pm .pa-status .pa-botao { background: var(--tl-mel); color: var(--tl-tinta); }
.pm-botao-mel:hover, .pm .pa-status .pa-botao:hover { background: #ecc153; }
.pm .pa-botao-claro, .pm-botao-claro { background: transparent; color: var(--tl-tinta); box-shadow: inset 0 0 0 2px var(--tl-tinta); }
.pm .pa-botao-claro:hover, .pm-botao-claro:hover { background: var(--tl-papel-2); }
.pm .pa-status .pa-botao-claro { background: transparent; color: var(--tl-tinta); }
.pm a:focus-visible, .pm button:focus-visible { outline: 3px solid var(--tl-mel); outline-offset: 3px; }

/* ---------- Seções ---------- */
.pm-secao { max-width: 1320px; margin: 0 auto; padding: 112px 32px; }
.pm-hero { max-width: 1320px; margin: 0 auto; padding: 40px 32px 112px; display: grid; grid-template-columns: 5fr 7fr; gap: 56px; align-items: start; }
.pm-hero > * { min-width: 0; }
.pm-faixa { background: var(--tl-papel-2); }

/* ---------- Planilha (PlanilhaDemo) na paleta TimeLabs ---------- */
.pm .pa-folha-wrap { background: #fff; border: 1px solid var(--tl-linha); border-radius: 10px; overflow: hidden; box-shadow: 0 30px 60px -30px rgba(43, 37, 32, 0.4); }
.pm .pa-folha { font-variant-numeric: tabular-nums; font-size: 15px; }
.pm .pa-linha { display: grid; grid-template-columns: 44px 0.8fr 1.6fr 1fr 0.9fr 0.8fr; border-bottom: 1px solid var(--tl-linha); }
.pm .pa-linha > span { padding: 10px 12px; min-height: 40px; border-right: 1px solid var(--tl-linha); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pm .pa-linha > span:last-child { border-right: 0; }
.pm .pa-cabeca { background: var(--tl-papel-2); font-weight: 600; font-size: 13px; }
.pm .pa-n { background: var(--tl-papel-2); color: var(--tl-tinta-2); text-align: right; font-size: 13px; }
.pm .pa-sel { box-shadow: inset 0 0 0 2px var(--tl-mel); position: relative; }
.pm .pa-sel::after { content: ""; position: absolute; right: -4px; bottom: -4px; width: 7px; height: 7px; background: var(--tl-mel); }
.pm .pa-ok { color: var(--tl-mel-escuro); font-weight: 600; }
.pm .pa-corpo { max-height: 360px; overflow-y: auto; }
.pm .pa-auto .pa-linha > span:not(.pa-n) { animation: pm-marca 1.2s ease-out both; }
@keyframes pm-marca { from { background: var(--tl-mel-suave); } to { background: transparent; } }
.pm .pa-status { display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; padding: 16px; border-top: 1px solid var(--tl-linha); background: var(--tl-papel-2); }
.pm .pa-status p { margin: 0; font-size: 16px; }

/* ---------- O que fazemos ---------- */
.pm-frentes { display: grid; grid-template-columns: 1fr 1fr; border-top: 3px solid var(--tl-tinta); }
.pm-frentes > div { padding: 36px 48px 0 0; }
.pm-frentes > div + div { padding-left: 48px; border-left: 1px solid var(--tl-linha); }

/* ---------- Tarefas (tabela) ---------- */
.pm-tabela { background: #fff; border: 1px solid var(--tl-linha); border-radius: 10px; overflow: hidden; max-width: 1000px; }
.pm-tab-linha { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--tl-linha); }
.pm-tab-linha:last-child { border-bottom: 0; }
.pm-tab-linha > span { padding: 16px 20px; font-size: 19px; }
.pm-tab-linha > span + span { border-left: 1px solid var(--tl-linha); color: var(--tl-tinta-2); }
.pm-tab-linha:not(.pm-tab-cabeca):hover { background: #fdf6e1; }
.pm-tab-cabeca { background: var(--tl-papel-2); }
.pm-tab-cabeca > span { font-size: 14px; font-weight: 600; }

/* ---------- Linha do tempo ---------- */
.pm-tempo { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; border-top: 3px solid var(--tl-tinta); }
.pm-tempo li { position: relative; padding-top: 32px; }
.pm-tempo li::before { content: ""; position: absolute; top: -10px; left: 0; width: 17px; height: 17px; border-radius: 50%; background: var(--tl-mel); box-shadow: 0 0 0 4px var(--tl-papel); }
.pm-quando { display: block; font-weight: 800; font-stretch: 75%; font-size: clamp(44px, 4.4vw, 72px); line-height: 1; letter-spacing: -0.035em; margin-bottom: 12px; }

/* ---------- Quem constrói ---------- */
.pm-pessoas { list-style: none; margin: 48px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.pm-foto { position: relative; aspect-ratio: 4 / 5; border-radius: 20px; overflow: hidden; display: grid; place-items: center; }
.pm-foto span { position: relative; background: var(--tl-mel); color: var(--tl-tinta); font-weight: 800; font-size: 40px; width: 104px; height: 104px; border-radius: 50%; display: grid; place-items: center; }
.pm-nome { font-weight: 700; font-size: 24px; margin: 16px 0 4px; }
.pm-reservado { margin: 0; color: var(--tl-tinta-2); font-size: 15px; }

/* ---------- Blog ---------- */
.pm-notas { list-style: none; margin: 0; padding: 0; max-width: 1000px; }
.pm-notas li { border-top: 1px solid var(--tl-linha); }
.pm-notas a { display: grid; grid-template-columns: 220px 1fr; gap: 24px; padding: 24px 0; color: var(--tl-tinta); text-decoration: none; }
.pm-notas a:hover .pm-h3 { text-decoration: underline; text-underline-offset: 5px; text-decoration-thickness: 2px; text-decoration-color: var(--tl-mel); }
.pm-notas .pm-data { color: var(--tl-tinta-2); font-size: 15px; padding-top: 6px; }

/* ---------- Fecho sobre o padrão ---------- */
.pm-fecho { position: relative; overflow: hidden; padding: 128px 32px; }
.pm-fecho-caixa { position: relative; max-width: 780px; margin: 0 auto; background: var(--tl-papel); border-radius: 28px; padding: 56px; }
.pm-acoes { display: flex; flex-wrap: wrap; gap: 14px; }

/* ---------- Celular ---------- */
@media (max-width: 960px) {
  .pm-nav { padding: 16px; }
  .pm-menu a:not(.pm-botao) { display: none; }
  .pm-hero { grid-template-columns: 1fr; gap: 40px; padding: 16px 16px 72px; }
  .pm-secao { padding: 72px 16px; }
  .pm .pa-folha { overflow-x: auto; }
  .pm .pa-linha { min-width: 620px; }
  .pm-frentes { grid-template-columns: 1fr; }
  .pm-frentes > div { padding: 28px 0 0; }
  .pm-frentes > div + div { padding-left: 0; border-left: 0; border-top: 1px solid var(--tl-linha); margin-top: 28px; }
  .pm-tab-linha { grid-template-columns: 1fr; }
  .pm-tab-linha > span + span { border-left: 0; padding-top: 0; font-size: 16px; }
  .pm-tempo { grid-template-columns: 1fr; border-top: 0; border-left: 3px solid var(--tl-tinta); gap: 32px; padding-left: 24px; }
  .pm-tempo li { padding-top: 0; }
  .pm-tempo li::before { top: 6px; left: -34px; }
  .pm-pessoas { grid-template-columns: 1fr; }
  .pm-foto { aspect-ratio: 16 / 9; }
  .pm-notas a { grid-template-columns: 1fr; gap: 6px; }
  .pm-fecho { padding: 64px 16px; }
  .pm-fecho-caixa { padding: 32px 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .pm .pa-auto .pa-linha > span:not(.pa-n) { animation: none; }
}
`;
