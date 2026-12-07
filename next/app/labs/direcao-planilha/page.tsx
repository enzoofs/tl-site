import type { Metadata } from "next";
import { Archivo } from "next/font/google";
import { PlanilhaDemo } from "@/components/direcoes/planilha-demo";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";

// Direção A · "Planilha". Protótipo fora do Google (noindex).
export const metadata: Metadata = {
  title: "Direção A · Planilha — TimeLabs",
  robots: { index: false, follow: false },
};

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--pa-fonte" });

// Exemplos de tarefas (do bloco de integrações do site atual).
const TAREFAS = [
  ["Emitir cobrança", "Planilha de clientes e WhatsApp"],
  ["Consolidar pedidos", "Mercado Livre e planilha de estoque"],
  ["Ler PDF de nota fiscal", "Caixa de e-mail e sistema de gestão"],
  ["Transcrever áudio", "WhatsApp"],
  ["Responder mensagem", "WhatsApp e Instagram"],
  ["Atualizar planilha", "Google Drive"],
  ["Avisar o time quando algo trava", "WhatsApp e e-mail"],
] as const;

const PROMESSAS = [
  ["7 dias", "do primeiro papo ao diagnóstico assinado"],
  ["2 semanas", "da assinatura ao primeiro sistema rodando"],
  ["6 meses", "de manutenção inclusa depois de entregue"],
] as const;

export default function DirecaoPlanilha() {
  return (
    <div className={`pa ${archivo.variable}`}>
      <p className="pa-aviso">Protótipo, direção A de 3. Dados da planilha são fictícios.</p>

      <header className="pa-nav">
        <span className="pa-marca">TimeLabs</span>
        <a href={LINK_AGENDAR} className="pa-nav-link">Agendar conversa</a>
      </header>

      <main>
        <section className="pa-hero">
          <div className="pa-hero-texto">
            <h1 className="pa-h1">Copiar, colar, conferir. Repetir 400&nbsp;vezes.</h1>
            <p className="pa-lede">
              É assim que a sua equipe passa a manhã. A TimeLabs constrói o sistema
              que faz isso sozinho, ligado às ferramentas que vocês já usam.
            </p>
            <a href={LINK_AGENDAR} className="pa-botao">Agendar conversa de 30 minutos</a>
          </div>
          <PlanilhaDemo />
        </section>

        <section className="pa-secao">
          <h2 className="pa-h2">Tarefas que a gente tira das mãos da sua equipe</h2>
          <div className="pa-tabela" role="table" aria-label="Exemplos de tarefas automatizadas">
            <div className="pa-tab-linha pa-tab-cabeca" role="row">
              <span role="columnheader">Tarefa</span>
              <span role="columnheader">Onde acontece hoje</span>
            </div>
            {TAREFAS.map(([tarefa, onde]) => (
              <div className="pa-tab-linha" role="row" key={tarefa}>
                <span role="cell">{tarefa}</span>
                <span role="cell">{onde}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="pa-secao pa-promessas">
          {PROMESSAS.map(([numero, texto]) => (
            <div key={numero}>
              <p className="pa-promessa-num">{numero}</p>
              <p>{texto}</p>
            </div>
          ))}
        </section>

        <section className="pa-fecho">
          <h2 className="pa-h1">Qual é a planilha da sua empresa?</h2>
          <p className="pa-lede">Conta pra gente em 30 minutos. Você sai com um plano por escrito.</p>
          <div className="pa-acoes">
            <a href={LINK_AGENDAR} className="pa-botao pa-botao-amarelo">Agendar conversa</a>
            <a
              href={linkWhatsapp("Olá! Quero mostrar uma tarefa repetitiva da minha empresa.")}
              className="pa-botao pa-botao-claro"
              target="_blank"
              rel="noopener noreferrer"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <style>{ESTILOS}</style>
    </div>
  );
}

const ESTILOS = `
/* desliga grão, vinheta e fundo creme do site atual só nesta rota */
body::before, body::after { display: none !important; }
body { background: #ffffff; }
.pa {
  --pa-papel: #ffffff;
  --pa-tinta: #1c1e22;
  --pa-grade: #dadde1;
  --pa-cabeca: #f1f3f5;
  --pa-sel: #2f5bff;
  --pa-marca-texto: #ffe45c;
  background: var(--pa-papel);
  color: var(--pa-tinta);
  font-family: var(--pa-fonte), system-ui, sans-serif;
  min-height: 100vh;
}
.pa-aviso { margin: 0; padding: 8px 16px; font-size: 13px; text-align: center; background: var(--pa-cabeca); }
.pa-nav {
  display: flex; justify-content: space-between; align-items: center;
  max-width: 1320px; margin: 0 auto; padding: 20px 32px;
}
.pa-marca { font-weight: 800; font-stretch: 75%; font-size: 26px; letter-spacing: -0.02em; }
.pa-nav-link { color: var(--pa-tinta); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }

.pa-hero {
  max-width: 1320px; margin: 0 auto; padding: 48px 32px 96px;
  display: grid; grid-template-columns: 5fr 7fr; gap: 56px; align-items: start;
}
.pa-h1 {
  font-weight: 800; font-stretch: 72%;
  font-size: clamp(52px, 6.6vw, 112px); line-height: 0.9; letter-spacing: -0.03em;
  margin: 0 0 28px;
}
.pa-lede { font-size: clamp(18px, 1.4vw, 21px); line-height: 1.55; max-width: 34em; margin: 0 0 32px; }
.pa-botao {
  display: inline-block; border: 0; cursor: pointer;
  background: var(--pa-sel); color: #fff;
  font: 600 17px/1 var(--pa-fonte), sans-serif;
  padding: 18px 26px; text-decoration: none;
}
.pa-botao:hover { background: #1f45d6; }
.pa-botao:focus-visible, .pa-nav-link:focus-visible { outline: 3px solid var(--pa-marca-texto); outline-offset: 3px; }
.pa-botao-claro { background: transparent; color: var(--pa-tinta); box-shadow: inset 0 0 0 2px var(--pa-tinta); }
.pa-botao-claro:hover { background: var(--pa-cabeca); }
.pa-botao-amarelo { background: var(--pa-marca-texto); color: var(--pa-tinta); }
.pa-botao-amarelo:hover { background: #ffd91a; }

/* ---- Planilha ---- */
.pa-folha-wrap { border: 1px solid var(--pa-grade); box-shadow: 0 30px 60px -30px rgba(28, 30, 34, 0.35); }
/* itens do grid podem encolher; a planilha rola dentro da própria caixa no celular */
.pa-hero > * { min-width: 0; }
.pa-folha { font-variant-numeric: tabular-nums; font-size: 15px; }
.pa-linha {
  display: grid; grid-template-columns: 44px 0.8fr 1.6fr 1fr 0.9fr 0.8fr;
  border-bottom: 1px solid var(--pa-grade);
}
.pa-linha > span { padding: 10px 12px; min-height: 40px; border-right: 1px solid var(--pa-grade); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pa-linha > span:last-child { border-right: 0; }
.pa-cabeca { background: var(--pa-cabeca); font-weight: 600; font-size: 13px; }
.pa-n { background: var(--pa-cabeca); color: #7a8089; text-align: right; font-size: 13px; }
.pa-sel { box-shadow: inset 0 0 0 2px var(--pa-sel); position: relative; }
.pa-sel::after { content: ""; position: absolute; right: -4px; bottom: -4px; width: 7px; height: 7px; background: var(--pa-sel); }
.pa-ok { color: #1a7f45; font-weight: 600; }
.pa-corpo { max-height: 360px; overflow-y: auto; }
.pa-auto .pa-linha > span:not(.pa-n) { animation: pa-marca 1.2s ease-out both; }
@keyframes pa-marca { from { background: var(--pa-marca-texto); } to { background: transparent; } }
.pa-status {
  display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between;
  padding: 16px; border-top: 1px solid var(--pa-grade); background: var(--pa-cabeca);
}
.pa-status p { margin: 0; font-size: 16px; }

/* ---- Seções ---- */
.pa-secao { max-width: 1320px; margin: 0 auto; padding: 96px 32px; border-top: 1px solid var(--pa-grade); }
.pa-h2 { font-weight: 800; font-stretch: 80%; font-size: clamp(34px, 3.6vw, 56px); line-height: 1; letter-spacing: -0.02em; margin: 0 0 40px; max-width: 16em; }
.pa-tabela { border: 1px solid var(--pa-grade); max-width: 980px; }
.pa-tab-linha { display: grid; grid-template-columns: 1fr 1fr; border-bottom: 1px solid var(--pa-grade); }
.pa-tab-linha:last-child { border-bottom: 0; }
.pa-tab-linha > span { padding: 16px 18px; font-size: 19px; }
.pa-tab-linha > span + span { border-left: 1px solid var(--pa-grade); color: #4b5058; }
.pa-tab-linha:not(.pa-tab-cabeca):hover { background: #eef2ff; }
.pa-tab-cabeca { background: var(--pa-cabeca); }
.pa-tab-cabeca > span { font-size: 14px; font-weight: 600; }
.pa-promessas { display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; }
.pa-promessas p { margin: 0; font-size: 18px; line-height: 1.5; }
.pa-promessa-num { font-weight: 800; font-stretch: 72%; font-size: clamp(56px, 6vw, 96px) !important; line-height: 1 !important; letter-spacing: -0.03em; margin-bottom: 8px !important; }
.pa-fecho { background: var(--pa-tinta); color: #fff; padding: 120px 32px; }
.pa-fecho > * { max-width: 1256px; margin-left: auto; margin-right: auto; }
.pa-fecho .pa-lede { color: #c9ccd1; }
.pa-fecho .pa-botao-claro { color: #fff; box-shadow: inset 0 0 0 2px #fff; }
.pa-fecho .pa-botao-claro:hover { background: rgba(255,255,255,0.08); }
.pa-acoes { display: flex; flex-wrap: wrap; gap: 16px; }

@media (max-width: 960px) {
  .pa-hero { grid-template-columns: 1fr; gap: 40px; padding: 24px 16px 64px; }
  .pa-nav { padding: 16px; }
  .pa-secao { padding: 64px 16px; }
  .pa-fecho { padding: 80px 16px; }
  .pa-promessas { grid-template-columns: 1fr; }
  .pa-folha { overflow-x: auto; }
  .pa-linha { min-width: 620px; }
  .pa-tab-linha { grid-template-columns: 1fr; }
  .pa-tab-linha > span + span { border-left: 0; padding-top: 0; font-size: 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .pa-auto .pa-linha > span:not(.pa-n) { animation: none; }
}
`;
