import type { Metadata } from "next";
import { Bricolage_Grotesque } from "next/font/google";
import { SemanaDemo } from "@/components/direcoes/semana-demo";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";

// Direção B · "Semana". Protótipo fora do Google (noindex).
export const metadata: Metadata = {
  title: "Direção B · Semana — TimeLabs",
  robots: { index: false, follow: false },
};

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--pb-fonte" });

// A sequência real de um projeto (promessas do site atual).
const MARCOS = [
  { quando: "Dia 1", oque: "Conversa de 30 minutos. Você conta como o trabalho acontece." },
  { quando: "Dia 7", oque: "Diagnóstico assinado: onde a IA resolve e o que precisa de sistema próprio." },
  { quando: "Dia 14", oque: "Primeiro sistema rodando na operação de verdade." },
  { quando: "Mês 6", oque: "Ainda com a gente: manutenção inclusa, ajustes conforme o negócio muda." },
] as const;

export default function DirecaoSemana() {
  return (
    <div className={`pb ${bricolage.variable}`}>
      <p className="pb-aviso">Protótipo, direção B de 3. As contas usam 44 h por semana e 48 semanas por ano.</p>

      <header className="pb-nav">
        <span className="pb-marca">timelabs</span>
        <a href={LINK_AGENDAR} className="pb-nav-link">Agendar conversa</a>
      </header>

      <main>
        <section className="pb-hero">
          <h1 className="pb-h1">44 horas.</h1>
          <p className="pb-sub">
            É a semana de cada pessoa da sua equipe. Quantas dessas horas vão para
            copiar, colar e conferir?
          </p>
          <SemanaDemo />
        </section>

        <section className="pb-secao">
          <h2 className="pb-h2">Do primeiro papo ao sistema rodando</h2>
          <ol className="pb-linha-tempo">
            {MARCOS.map((m) => (
              <li key={m.quando}>
                <span className="pb-quando">{m.quando}</span>
                <p>{m.oque}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="pb-fecho">
          <h2 className="pb-h2">Devolve o tempo da sua equipe.</h2>
          <p className="pb-sub">A TimeLabs é consultoria de IA e software sob encomenda, em Belo Horizonte.</p>
          <div className="pb-acoes">
            <a href={LINK_AGENDAR} className="pb-botao">Agendar conversa de 30 minutos</a>
            <a
              href={linkWhatsapp("Olá! Quero entender quanto tempo dá pra devolver para a minha equipe.")}
              className="pb-botao pb-botao-claro"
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
body::before, body::after { display: none !important; }
body { background: #eef1f5; }
.pb {
  --pb-fundo: #eef1f5;
  --pb-tinta: #0f1b2d;
  --pb-bloco: #ffffff;
  --pb-rep: #9aa6b8;
  --pb-livre: #2bd18a;
  --pb-linha: #d3d9e2;
  background: var(--pb-fundo);
  color: var(--pb-tinta);
  font-family: var(--pb-fonte), system-ui, sans-serif;
  min-height: 100vh;
}
.pb-aviso { margin: 0; padding: 8px 16px; font-size: 13px; text-align: center; background: #dfe5ec; }
.pb-nav { display: flex; justify-content: space-between; align-items: center; max-width: 1280px; margin: 0 auto; padding: 20px 32px; }
.pb-marca { font-weight: 700; font-size: 24px; letter-spacing: -0.03em; }
.pb-nav-link { color: var(--pb-tinta); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }

.pb-hero { max-width: 1280px; margin: 0 auto; padding: 24px 32px 112px; }
.pb-h1 {
  font-weight: 800; font-stretch: 75%;
  font-size: clamp(96px, 19vw, 300px); line-height: 0.82; letter-spacing: -0.05em;
  margin: 0 0 24px;
}
.pb-sub { font-size: clamp(20px, 2vw, 28px); line-height: 1.35; max-width: 26em; margin: 0 0 56px; font-weight: 400; }

/* ---- Grade da semana ---- */
.pb-demo { display: grid; grid-template-columns: 7fr 5fr; gap: 56px; align-items: center; }
.pb-semana { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
.pb-dia { display: grid; gap: 6px; }
.pb-dia-nome { font-size: 15px; font-weight: 600; margin-bottom: 4px; }
.pb-hora {
  height: 34px; background: var(--pb-bloco); border-radius: 3px;
  transition: background 0.5s ease, transform 0.5s ease;
}
.pb-rep { background: var(--pb-rep); background-image: repeating-linear-gradient(135deg, transparent 0 6px, rgba(255,255,255,0.25) 6px 8px); }
.pb-fora { background: transparent; box-shadow: inset 0 0 0 1px var(--pb-linha); }
.pb-devolvida .pb-rep { background: var(--pb-livre); background-image: none; transform: scale(1.04); }
.pb-controles { display: grid; gap: 20px; }
.pb-rotulo { font-size: 18px; line-height: 1.4; }
.pb-faixa { width: 100%; accent-color: var(--pb-tinta); height: 28px; }
.pb-resultado { font-size: 22px; line-height: 1.35; font-weight: 600; margin: 0; min-height: 3em; }
.pb-botao {
  display: inline-block; justify-self: start; border: 0; cursor: pointer;
  background: var(--pb-tinta); color: #fff; border-radius: 999px;
  font: 600 17px/1 var(--pb-fonte), sans-serif; padding: 18px 28px; text-decoration: none;
}
.pb-botao:hover { background: #22324d; }
.pb-botao-claro { background: transparent; color: var(--pb-tinta); box-shadow: inset 0 0 0 2px var(--pb-tinta); }
.pb-botao-claro:hover { background: #dfe5ec; }
.pb-botao:focus-visible, .pb-faixa:focus-visible, .pb-nav-link:focus-visible { outline: 3px solid var(--pb-livre); outline-offset: 3px; }

/* ---- Linha do tempo ---- */
.pb-secao { max-width: 1280px; margin: 0 auto; padding: 112px 32px; }
.pb-h2 { font-weight: 800; font-stretch: 80%; font-size: clamp(40px, 5vw, 76px); line-height: 0.95; letter-spacing: -0.035em; margin: 0 0 56px; max-width: 14em; }
.pb-linha-tempo { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; border-top: 3px solid var(--pb-tinta); }
.pb-linha-tempo li { position: relative; padding-top: 32px; }
.pb-linha-tempo li::before { content: ""; position: absolute; top: -10px; left: 0; width: 17px; height: 17px; border-radius: 50%; background: var(--pb-livre); box-shadow: 0 0 0 4px var(--pb-fundo); }
.pb-quando { display: block; font-weight: 800; font-stretch: 75%; font-size: clamp(40px, 4vw, 64px); line-height: 1; letter-spacing: -0.03em; margin-bottom: 12px; }
.pb-linha-tempo p { margin: 0; font-size: 18px; line-height: 1.5; max-width: 18em; }

.pb-fecho { background: var(--pb-tinta); color: #fff; padding: 128px 32px; }
.pb-fecho > * { max-width: 1216px; margin-left: auto; margin-right: auto; }
.pb-fecho .pb-sub { color: #b9c3d3; }
.pb-fecho .pb-botao { background: var(--pb-livre); color: var(--pb-tinta); }
.pb-fecho .pb-botao-claro { background: transparent; color: #fff; box-shadow: inset 0 0 0 2px #fff; }
.pb-acoes { display: flex; flex-wrap: wrap; gap: 16px; }

@media (max-width: 960px) {
  .pb-nav { padding: 16px; }
  .pb-hero { padding: 16px 16px 72px; }
  .pb-demo { grid-template-columns: 1fr; gap: 32px; }
  .pb-hora { height: 22px; }
  .pb-secao { padding: 72px 16px; }
  .pb-linha-tempo { grid-template-columns: 1fr; border-top: 0; border-left: 3px solid var(--pb-tinta); gap: 32px; padding-left: 24px; }
  .pb-linha-tempo li { padding-top: 0; }
  .pb-linha-tempo li::before { top: 6px; left: -34px; }
  .pb-fecho { padding: 88px 16px; }
}
@media (prefers-reduced-motion: reduce) {
  .pb-hora { transition: none; }
  .pb-devolvida .pb-rep { transform: none; }
}
`;
