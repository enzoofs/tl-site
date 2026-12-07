// Estrutura da home nova (layout, grades, celular). Não define fonte nem
// "personalidade": isso fica na pele de cada protótipo (pele-a.ts / pele-b.ts),
// que preenche as variáveis --hn-*.

export const ESTRUTURA = `
.hn { background: var(--hn-fundo); color: var(--hn-tinta); font-family: var(--hn-fonte-texto); }
.hn-aviso { margin: 0; padding: 8px 16px; font: 500 13px/1.4 system-ui, sans-serif; text-align: center; background: #f6e3a6; color: #2b2520; }

/* ---------- Navegação ---------- */
.hn-nav { display: flex; justify-content: space-between; align-items: center; max-width: 1280px; margin: 0 auto; padding: 20px 32px; }
.hn-marca { font-family: var(--hn-fonte-titulo); font-size: 30px; line-height: 1; color: var(--hn-tinta); text-decoration: none; position: relative; }
.hn-marca-ponto { position: absolute; left: 0.43em; top: -0.02em; width: 0.2em; height: 0.2em; background: var(--hn-mel); clip-path: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%); }
.hn-menu { display: flex; gap: 28px; align-items: center; }
.hn-menu a { color: var(--hn-tinta); text-decoration: none; font-size: 16px; }
.hn-menu a:hover { text-decoration: underline; text-underline-offset: 5px; text-decoration-color: var(--hn-mel); }
.hn-menu a.hn-botao { padding: 12px 20px; font-size: 15px; color: var(--hn-fundo); }
.hn-menu a.hn-botao:hover { text-decoration: none; }

/* ---------- Tipografia ---------- */
.hn-olho { font-family: var(--hn-fonte-olho); font-size: 13px; letter-spacing: var(--hn-olho-espaco, 0.18em); text-transform: uppercase; color: var(--hn-mel-escuro); margin: 0 0 16px; }
.hn-h1 { font-family: var(--hn-fonte-titulo); font-size: clamp(44px, 5.6vw, 84px); line-height: 1.02; letter-spacing: -0.02em; margin: 0 0 24px; max-width: 12em; text-wrap: balance; }
.hn-h2 { font-family: var(--hn-fonte-titulo); font-size: clamp(34px, 3.8vw, 56px); line-height: 1.05; letter-spacing: -0.015em; margin: 0 0 48px; max-width: 16em; text-wrap: balance; }
.hn-h3 { font-family: var(--hn-fonte-titulo); font-size: clamp(24px, 2vw, 30px); line-height: 1.15; margin: 0 0 10px; }
.hn-lede { font-size: clamp(18px, 1.4vw, 21px); line-height: 1.55; max-width: 34em; margin: 0 0 32px; }
.hn-texto { font-size: 17px; line-height: 1.6; margin: 0; max-width: 36em; color: var(--hn-tinta-2); }
.hn-rotulo { font-family: var(--hn-fonte-olho); font-size: 13px; text-transform: uppercase; letter-spacing: 0.12em; color: var(--hn-tinta-2); margin: 56px 0 16px; }
.hn-link { display: inline-block; margin-top: 16px; font-weight: 600; color: var(--hn-tinta); text-decoration: underline; text-decoration-color: var(--hn-mel); text-decoration-thickness: 2px; text-underline-offset: 5px; }

/* ---------- Botões ---------- */
.hn-botao { display: inline-flex; align-items: center; justify-content: center; border-radius: var(--hn-raio-botao); background: var(--hn-tinta); color: var(--hn-fundo); font: 600 16px/1 var(--hn-fonte-botao); padding: 17px 26px; text-decoration: none; transition: background .2s, transform .2s; }
.hn-botao:hover { transform: translateY(-1px); }
.hn-botao-mel { background: var(--hn-mel); color: #2b2520; }
.hn-botao-mel:hover { background: #ecc153; }
.hn-botao-claro { background: transparent; color: var(--hn-tinta); box-shadow: inset 0 0 0 1.5px var(--hn-tinta); }
.hn-acoes { display: flex; flex-wrap: wrap; gap: 12px; }
.hn a:focus-visible, .hn summary:focus-visible { outline: 3px solid var(--hn-mel); outline-offset: 3px; }

/* ---------- Seções ---------- */
.hn-secao { max-width: 1280px; margin: 0 auto; padding: 120px 32px; }
.hn-faixa { background: var(--hn-fundo-2); }

/* ---------- Hero ---------- */
.hn-hero { max-width: 1280px; margin: 0 auto; padding: 56px 32px 48px; display: grid; grid-template-columns: 5fr 6fr; gap: 56px; align-items: center; }
.hn-hero > * { min-width: 0; }
.hn-hero-painel { position: relative; aspect-ratio: 5 / 4; border-radius: var(--hn-raio); overflow: hidden; background: var(--hn-fundo-2); }
.hn-hero-print { position: absolute; left: 9%; top: 12%; width: 100%; height: 100%; border-radius: 10px; overflow: hidden; box-shadow: 0 30px 70px -30px rgba(43, 37, 32, 0.55); border: 1px solid var(--hn-linha); }
.hn-hero-print img { object-fit: cover; object-position: left top; }

/* ---------- Projetos ---------- */
.hn-projetos { display: grid; grid-template-columns: repeat(2, 1fr); gap: 28px; }
.hn-projeto { display: flex; flex-direction: column; background: var(--hn-cartao); border: 1px solid var(--hn-linha); border-radius: var(--hn-raio); overflow: hidden; color: inherit; text-decoration: none; transition: transform .25s, box-shadow .25s; }
a.hn-projeto:hover { transform: translateY(-3px); box-shadow: 0 24px 48px -28px rgba(43, 37, 32, 0.45); }
.hn-print { position: relative; aspect-ratio: 16 / 10; background: var(--hn-fundo-2); border-bottom: 1px solid var(--hn-linha); overflow: hidden; }
.hn-print img { object-fit: cover; object-position: left top; }
.hn-print-vazio { display: grid; place-items: center; }
.hn-print-falta { font-family: var(--hn-fonte-olho); font-size: 13px; letter-spacing: 0.15em; text-transform: uppercase; color: var(--hn-tinta-2); border: 1.5px dashed var(--hn-linha-forte); border-radius: 8px; padding: 14px 22px; }
.hn-projeto-texto { padding: 28px 32px 32px; }
.hn-selo { display: inline-block; margin: 0 0 14px; font-family: var(--hn-fonte-olho); font-size: 12px; letter-spacing: 0.1em; text-transform: uppercase; padding: 5px 10px; border-radius: 999px; background: var(--hn-fundo-2); color: var(--hn-tinta-2); }
.hn-selo[data-situacao="No ar"] { background: var(--hn-mel); color: #2b2520; }

/* ---------- O que fazemos ---------- */
.hn-frentes { display: grid; grid-template-columns: 1fr 1fr; gap: 56px; padding-top: 32px; border-top: 2px solid var(--hn-tinta); }
.hn-tarefas { list-style: none; margin: 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px; }
.hn-tarefas li { padding: 10px 16px; border: 1px solid var(--hn-linha-forte); border-radius: 999px; font-size: 16px; background: var(--hn-fundo); }

/* ---------- Como trabalhamos ---------- */
.hn-passos { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 32px; border-top: 2px solid var(--hn-tinta); }
.hn-passos li { position: relative; padding-top: 32px; }
.hn-passos li::before { content: ""; position: absolute; top: -9px; left: 0; width: 16px; height: 16px; background: var(--hn-mel); clip-path: var(--hn-marcador); }
.hn-quando { display: block; font-family: var(--hn-fonte-titulo); font-size: clamp(32px, 3vw, 44px); line-height: 1; margin-bottom: 12px; }

/* ---------- Quem somos ---------- */
.hn-pessoas { list-style: none; margin: 0 0 24px; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.hn-foto { position: relative; aspect-ratio: 4 / 5; border-radius: var(--hn-raio); overflow: hidden; background: var(--hn-fundo); }
.hn-foto img { object-fit: cover; filter: grayscale(1) contrast(1.05); transition: filter .4s; }
.hn-pessoas li:hover .hn-foto img { filter: none; }
.hn-nome { font-family: var(--hn-fonte-titulo); font-size: 24px; margin: 18px 0 2px; }
.hn-papel { font-family: var(--hn-fonte-olho); font-size: 13px; text-transform: uppercase; letter-spacing: 0.1em; color: var(--hn-mel-escuro); margin: 0 0 10px; }

/* ---------- Perguntas ---------- */
.hn-perguntas { max-width: 820px; border-top: 1px solid var(--hn-linha-forte); }
.hn-perguntas details { border-bottom: 1px solid var(--hn-linha-forte); }
.hn-perguntas summary { cursor: pointer; list-style: none; display: flex; justify-content: space-between; gap: 24px; padding: 24px 0; font-family: var(--hn-fonte-titulo); font-size: 21px; }
.hn-perguntas summary::-webkit-details-marker { display: none; }
.hn-perguntas summary::after { content: "+"; font-family: var(--hn-fonte-olho); color: var(--hn-mel-escuro); transition: transform .2s; }
.hn-perguntas details[open] summary::after { transform: rotate(45deg); }
.hn-perguntas details p { padding: 0 0 24px; }

/* ---------- Contato ---------- */
.hn-fecho { position: relative; overflow: hidden; padding: 128px 32px; background: #2b2520; }
.hn-fecho-caixa { position: relative; max-width: 780px; margin: 0 auto; background: var(--hn-fundo); border-radius: var(--hn-raio); padding: 56px; }
.hn-fecho .hn-h2 { margin-bottom: 20px; }

/* ---------- Contato com agenda ---------- */
.hn-fecho-com-agenda { max-width: 1040px; }
.hn-agenda { margin-top: 40px; border: 1px solid var(--hn-linha); border-radius: 12px; min-height: 640px; overflow: hidden; background: #fff; }
.hn-agenda-alt { margin: 16px 0 0; font-size: 15px; color: var(--hn-tinta-2); }
.hn-agenda-alt a { color: var(--hn-tinta); }

/* ---------- Menu do celular ---------- */
.hn-menu-celular { display: none; position: relative; }
.hn-menu-celular summary { list-style: none; cursor: pointer; padding: 10px 18px; border-radius: var(--hn-raio-botao); box-shadow: inset 0 0 0 1.5px var(--hn-tinta); font-weight: 600; }
.hn-menu-celular summary::-webkit-details-marker { display: none; }
.hn-menu-celular nav { position: absolute; right: 0; top: calc(100% + 8px); z-index: 20; width: min(300px, 88vw); display: flex; flex-direction: column; gap: 4px; padding: 16px; background: var(--hn-cartao); border: 1px solid var(--hn-linha); border-radius: 16px; box-shadow: 0 24px 48px -24px rgba(43, 37, 32, 0.45); }
.hn-menu-celular nav a { padding: 12px 8px; color: var(--hn-tinta); text-decoration: none; font-size: 17px; }
.hn-menu-celular nav a.hn-botao { margin-top: 8px; padding: 16px; }

/* ---------- Celular ---------- */
@media (max-width: 960px) {
  .hn-nav { padding: 16px; }
  .hn-menu { display: none; }
  .hn-menu-celular { display: block; }
  .hn-agenda { min-height: 720px; margin-left: -8px; margin-right: -8px; }
  .hn-hero { grid-template-columns: 1fr; gap: 40px; padding: 24px 16px 72px; }
  .hn-secao { padding: 72px 16px; }
  .hn-projetos, .hn-frentes, .hn-pessoas { grid-template-columns: 1fr; }
  .hn-frentes { gap: 32px; }
  .hn-passos { grid-template-columns: 1fr; border-top: 0; border-left: 2px solid var(--hn-tinta); padding-left: 24px; gap: 28px; }
  .hn-passos li { padding-top: 0; }
  .hn-passos li::before { top: 4px; left: -33px; }
  .hn-foto { aspect-ratio: 1 / 1; }
  .hn-fecho { padding: 64px 16px; }
  .hn-fecho-caixa { padding: 32px 24px; }
  .hn-acoes .hn-botao { width: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  .hn-botao, .hn-projeto, .hn-foto img { transition: none; }
}
`;
