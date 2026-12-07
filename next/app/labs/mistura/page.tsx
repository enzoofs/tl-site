import type { Metadata } from "next";
import Link from "next/link";
import { Bricolage_Grotesque } from "next/font/google";
import { PlanilhaDemo } from "@/components/direcoes/planilha-demo";
import { Azulejo } from "@/components/direcoes/azulejo";
import { ESTILOS_MISTURA } from "@/components/mistura/estilos";
import { dataPorExtenso } from "@/components/blog/artigo-layout";
import { ARTIGOS } from "@/lib/artigos";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";

// Protótipo "Mistura": planilha (direção A) + tipografia (B) + azulejo (C),
// na paleta TimeLabs. Fora do Google (noindex); a home atual não muda.
export const metadata: Metadata = {
  title: "Protótipo · Mistura — TimeLabs",
  robots: { index: false, follow: false },
};

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--pm-fonte" });

// Cores do azulejo nesta versão: grafite com linhas cor de papel
const AZULEJO = { fundo: "#2b2520", linha: "#efe9da" } as const;

const FRENTES = [
  {
    titulo: "Consultoria de IA",
    texto: "Mapeamos onde a IA resolve de verdade, não onde é moda. Agentes que leem, respondem, decidem e avisam, ligados às ferramentas que a sua equipe já usa. Você sai sabendo o que automatizar primeiro e o retorno esperado.",
  },
  {
    titulo: "Software sob encomenda",
    texto: "Quando não existe ferramenta pronta para o seu processo, a gente constrói uma, pensada para o seu jeito de trabalhar. Sistema seu, sem mensalidade de plataforma genérica que resolve metade do problema.",
  },
] as const;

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

// A sequência real de um projeto (promessas do site atual).
const MARCOS = [
  { quando: "Dia 1", oque: "Conversa de 30 minutos. Você conta como o trabalho acontece." },
  { quando: "Dia 7", oque: "Diagnóstico assinado: onde a IA resolve e o que precisa de sistema próprio." },
  { quando: "Dia 14", oque: "Primeiro sistema rodando na operação de verdade." },
  { quando: "Mês 6", oque: "Manutenção ainda inclusa, com ajustes conforme o negócio muda." },
] as const;

const PESSOAS = [
  { nome: "Enzo Ferraz", iniciais: "EF" },
  { nome: "Francisco Fonseca", iniciais: "FF" },
  { nome: "Marcos Paes", iniciais: "MP" },
] as const;

export default function Mistura() {
  return (
    <div className={`pm ${bricolage.variable}`}>
      <p className="pm-aviso">Protótipo: a mistura das 3 direções na paleta TimeLabs. Dados da planilha são fictícios.</p>

      <header className="pm-nav">
        <Link href="/labs/mistura" className="pm-marca">time<span>labs</span></Link>
        <nav className="pm-menu" aria-label="Principal">
          <a href="#o-que-fazemos">O que fazemos</a>
          <a href="#como">Como funciona</a>
          <Link href="/blog">Blog</Link>
          <a href={LINK_AGENDAR} className="pm-botao">Agendar conversa</a>
        </nav>
      </header>

      <main>
        <section className="pm-hero">
          <div>
            <h1 className="pm-h1">Copiar, colar, conferir. Repetir 400&nbsp;vezes.</h1>
            <p className="pm-lede">
              É assim que a sua equipe passa a manhã. A TimeLabs constrói o sistema
              que faz isso sozinho, ligado às ferramentas que vocês já usam.
            </p>
            <a href={LINK_AGENDAR} className="pm-botao">Agendar conversa de 30 minutos</a>
          </div>
          <PlanilhaDemo />
        </section>

        <div className="pm-faixa" id="o-que-fazemos">
          <section className="pm-secao">
            <h2 className="pm-h2">Duas formas de tirar o trabalho repetitivo da sua equipe</h2>
            <div className="pm-frentes">
              {FRENTES.map((f) => (
                <div key={f.titulo}>
                  <h3 className="pm-h3">{f.titulo}</h3>
                  <p className="pm-texto">{f.texto}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <section className="pm-secao">
          <h2 className="pm-h2">Tarefas que a gente tira das mãos da sua equipe</h2>
          <div className="pm-tabela" role="table" aria-label="Exemplos de tarefas automatizadas">
            <div className="pm-tab-linha pm-tab-cabeca" role="row">
              <span role="columnheader">Tarefa</span>
              <span role="columnheader">Onde acontece hoje</span>
            </div>
            {TAREFAS.map(([tarefa, onde]) => (
              <div className="pm-tab-linha" role="row" key={tarefa}>
                <span role="cell">{tarefa}</span>
                <span role="cell">{onde}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="pm-faixa" id="como">
          <section className="pm-secao">
            <h2 className="pm-h2">Do primeiro papo ao sistema rodando</h2>
            <ol className="pm-tempo">
              {MARCOS.map((m) => (
                <li key={m.quando}>
                  <span className="pm-quando">{m.quando}</span>
                  <p className="pm-texto">{m.oque}</p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <section className="pm-secao">
          <h2 className="pm-h2">Quem faz o diagnóstico é quem constrói</h2>
          <p className="pm-lede">
            Sem repasse. As três pessoas que conversam com você são as que escrevem o
            sistema e cuidam dele depois.
          </p>
          <ul className="pm-pessoas">
            {PESSOAS.map((p, i) => (
              <li key={p.nome}>
                <div className="pm-foto">
                  <Azulejo id={`pm-az-${i}`} fundo={AZULEJO.fundo} linha={AZULEJO.linha} />
                  <span>{p.iniciais}</span>
                </div>
                <p className="pm-nome">{p.nome}</p>
                <p className="pm-reservado">Foto e uma linha sobre a pessoa, a preencher</p>
              </li>
            ))}
          </ul>
        </section>

        <div className="pm-faixa">
          <section className="pm-secao">
            <h2 className="pm-h2">O que estamos aprendendo</h2>
            <ul className="pm-notas">
              {ARTIGOS.map((a) => (
                <li key={a.slug}>
                  <Link href={`/blog/${a.slug}`}>
                    <span className="pm-data">
                      {dataPorExtenso(a.data)}, {a.leitura} min de leitura
                    </span>
                    <span className="pm-h3" style={{ margin: 0 }}>{a.titulo}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="pm-fecho">
          <Azulejo id="pm-az-fecho" fundo={AZULEJO.fundo} linha={AZULEJO.linha} tamanho={96} />
          <div className="pm-fecho-caixa">
            <h2 className="pm-h2" style={{ marginBottom: 20 }}>Qual é a planilha da sua empresa?</h2>
            <p className="pm-lede">
              Conta pra gente em 30 minutos. Você sai com um plano por escrito: o que a
              IA resolve, o que precisa de sistema próprio e quanto tempo isso devolve.
            </p>
            <div className="pm-acoes">
              <a href={LINK_AGENDAR} className="pm-botao pm-botao-mel">Agendar conversa</a>
              <a
                href={linkWhatsapp("Olá! Quero mostrar uma tarefa repetitiva da minha empresa.")}
                className="pm-botao pm-botao-claro"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <style>{ESTILOS_MISTURA}</style>
    </div>
  );
}
