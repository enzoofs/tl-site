import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";
import { Azulejo } from "@/components/direcoes/azulejo";

// Direção C · "Conversa". Azulejo da Pampulha (cobalto e branco) + o canal real
// das PMEs de BH: a conversa no WhatsApp. Protótipo fora do Google (noindex).
export const metadata: Metadata = {
  title: "Direção C · Conversa — TimeLabs",
  robots: { index: false, follow: false },
};

const familjen = Familjen_Grotesk({ subsets: ["latin"], variable: "--pc-fonte" });

// Conversa ilustrativa (exemplo de diagnóstico; não é um cliente real).
const MENSAGENS = [
  { de: "cliente", texto: "Aqui a gente lança pedido do Mercado Livre no sistema na mão, um por um." },
  { de: "timelabs", texto: "Quantos pedidos por dia, mais ou menos?" },
  { de: "cliente", texto: "Uns 120. São duas pessoas a manhã inteira nisso." },
  {
    de: "timelabs",
    texto: "Dá pra ler o pedido sozinho, lançar no seu sistema e só avisar no WhatsApp quando algo não bater. Te mostro como numa conversa de 30 minutos?",
  },
] as const;

const PESSOAS = [
  { nome: "Enzo Ferraz", iniciais: "EF" },
  { nome: "Francisco Fonseca", iniciais: "FF" },
  { nome: "Marcos Paes", iniciais: "MP" },
] as const;

export default function DirecaoConversa() {
  return (
    <div className={`pc ${familjen.variable}`}>
      <p className="pc-aviso">Protótipo, direção C de 3. A conversa é um exemplo, não um cliente real.</p>

      <header className="pc-nav">
        <span className="pc-marca">TimeLabs</span>
        <a href={LINK_AGENDAR} className="pc-nav-link">Agendar conversa</a>
      </header>

      <main>
        <section className="pc-hero">
          <div className="pc-hero-texto">
            <h1 className="pc-h1">Conta pra gente como o trabalho acontece aí.</h1>
            <p className="pc-lede">
              Em 30 minutos você sai com um plano: o que a IA resolve, o que precisa
              de sistema próprio e quanto tempo isso devolve para a sua equipe.
            </p>
            <div className="pc-acoes">
              <a
                href={linkWhatsapp("Olá! Quero contar como o trabalho acontece aqui na empresa.")}
                className="pc-botao"
                target="_blank"
                rel="noopener noreferrer"
              >
                Começar pelo WhatsApp
              </a>
              <a href={LINK_AGENDAR} className="pc-botao pc-botao-claro">Agendar 30 minutos</a>
            </div>
          </div>

          <div className="pc-celular">
            <Azulejo id="pc-az-hero" />
            <ol className="pc-conversa" aria-label="Exemplo de conversa de diagnóstico">
              {MENSAGENS.map((m, i) => (
                <li
                  key={i}
                  className={`pc-msg pc-${m.de}`}
                  style={{ animationDelay: `${0.4 + i * 1.1}s` }}
                >
                  <span className="pc-quem">{m.de === "timelabs" ? "TimeLabs" : "Você"}</span>
                  {m.texto}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="pc-secao">
          <h2 className="pc-h2">Quem responde é quem constrói</h2>
          <p className="pc-lede">
            Sem repasse. As três pessoas que fazem o diagnóstico são as que escrevem o
            sistema e cuidam dele depois.
          </p>
          <ul className="pc-pessoas">
            {PESSOAS.map((p, i) => (
              <li key={p.nome}>
                <div className="pc-foto">
                  <Azulejo id={`pc-az-${i}`} />
                  <span>{p.iniciais}</span>
                </div>
                <p className="pc-nome">{p.nome}</p>
                <p className="pc-reservado">Foto e uma linha sobre a pessoa, a preencher</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="pc-fecho">
          <Azulejo id="pc-az-fecho" />
          <div className="pc-fecho-caixa">
            <h2 className="pc-h2">Manda um oi. A gente responde.</h2>
            <p className="pc-lede">Consultoria de IA e software sob encomenda, em Belo Horizonte.</p>
            <div className="pc-acoes">
              <a
                href={linkWhatsapp("Olá! Vim pelo site da TimeLabs.")}
                className="pc-botao"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>
              <a href={LINK_AGENDAR} className="pc-botao pc-botao-claro">Agendar 30 minutos</a>
            </div>
          </div>
        </section>
      </main>

      <style>{ESTILOS}</style>
    </div>
  );
}

const ESTILOS = `
body::before, body::after { display: none !important; }
body { background: #ffffff; }
.pc {
  --pc-branco: #ffffff;
  --pc-cobalto: #1e4fa0;
  --pc-cobalto-escuro: #0d2a5c;
  --pc-ceu: #e3ebf7;
  --pc-tinta: #12223d;
  background: var(--pc-branco);
  color: var(--pc-tinta);
  font-family: var(--pc-fonte), system-ui, sans-serif;
}
.pc-aviso { margin: 0; padding: 8px 16px; font-size: 13px; text-align: center; background: var(--pc-ceu); }
.pc-nav { display: flex; justify-content: space-between; align-items: center; max-width: 1280px; margin: 0 auto; padding: 20px 32px; }
.pc-marca { font-weight: 700; font-size: 24px; color: var(--pc-cobalto); }
.pc-nav-link { color: var(--pc-tinta); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; }

.pc-hero { max-width: 1280px; margin: 0 auto; padding: 40px 32px 112px; display: grid; grid-template-columns: 6fr 5fr; gap: 64px; align-items: center; }
.pc-h1 { font-weight: 700; font-size: clamp(48px, 6vw, 92px); line-height: 0.98; letter-spacing: -0.035em; margin: 0 0 28px; color: var(--pc-cobalto-escuro); }
.pc-lede { font-size: clamp(18px, 1.5vw, 22px); line-height: 1.5; max-width: 30em; margin: 0 0 36px; }
.pc-acoes { display: flex; flex-wrap: wrap; gap: 14px; }
.pc-botao {
  display: inline-block; background: var(--pc-cobalto); color: #fff; text-decoration: none;
  font-weight: 700; font-size: 17px; padding: 18px 26px; border-radius: 14px;
}
.pc-botao:hover { background: var(--pc-cobalto-escuro); }
.pc-botao-claro { background: var(--pc-ceu); color: var(--pc-cobalto-escuro); }
.pc-botao-claro:hover { background: #cfdcf0; }
.pc-botao:focus-visible, .pc-nav-link:focus-visible { outline: 3px solid #f2b705; outline-offset: 3px; }

/* ---- Celular com azulejo atrás ---- */
.pc-azulejo { position: absolute; inset: 0; width: 100%; height: 100%; }
.pc-celular { position: relative; border-radius: 28px; overflow: hidden; padding: 56px 28px; min-height: 520px; display: flex; align-items: center; }
.pc-conversa { position: relative; list-style: none; margin: 0; padding: 20px; display: grid; gap: 12px; width: 100%;
  background: rgba(255,255,255,0.94); border-radius: 22px; box-shadow: 0 24px 48px -24px rgba(13,42,92,0.6); }
.pc-msg { max-width: 85%; padding: 12px 14px; border-radius: 16px; font-size: 16px; line-height: 1.4;
  opacity: 0; transform: translateY(8px); animation: pc-chega 0.45s ease-out forwards; }
.pc-quem { display: block; font-size: 12px; font-weight: 700; margin-bottom: 2px; opacity: 0.75; }
.pc-cliente { background: var(--pc-ceu); justify-self: start; border-bottom-left-radius: 4px; }
.pc-timelabs { background: var(--pc-cobalto); color: #fff; justify-self: end; border-bottom-right-radius: 4px; }
@keyframes pc-chega { to { opacity: 1; transform: none; } }

/* ---- Pessoas ---- */
.pc-secao { max-width: 1280px; margin: 0 auto; padding: 112px 32px; }
.pc-h2 { font-weight: 700; font-size: clamp(36px, 4.4vw, 64px); line-height: 1; letter-spacing: -0.03em; margin: 0 0 20px; color: var(--pc-cobalto-escuro); max-width: 16em; }
.pc-pessoas { list-style: none; margin: 48px 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, 1fr); gap: 28px; }
.pc-foto { position: relative; aspect-ratio: 4 / 5; border-radius: 20px; overflow: hidden; display: grid; place-items: center; }
.pc-foto span { position: relative; background: #fff; color: var(--pc-cobalto); font-weight: 700; font-size: 40px; width: 104px; height: 104px; border-radius: 50%; display: grid; place-items: center; }
.pc-nome { font-weight: 700; font-size: 24px; margin: 16px 0 4px; }
.pc-reservado { margin: 0; color: #5a6a85; font-size: 15px; }

.pc-fecho { position: relative; padding: 120px 32px; overflow: hidden; }
.pc-fecho-caixa { position: relative; max-width: 760px; margin: 0 auto; background: #fff; border-radius: 28px; padding: 56px; }

@media (max-width: 960px) {
  .pc-nav { padding: 16px; }
  .pc-hero { grid-template-columns: 1fr; gap: 40px; padding: 16px 16px 72px; }
  .pc-celular { padding: 28px 14px; min-height: 0; }
  .pc-secao { padding: 72px 16px; }
  .pc-pessoas { grid-template-columns: 1fr; }
  .pc-foto { aspect-ratio: 16 / 9; }
  .pc-fecho { padding: 64px 16px; }
  .pc-fecho-caixa { padding: 32px 24px; }
}
@media (prefers-reduced-motion: reduce) {
  .pc-msg { animation: none; opacity: 1; transform: none; }
}
`;
