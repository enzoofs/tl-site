import Link from "next/link";
import Button from "@/components/ui/button";
import { ARTIGOS } from "@/lib/artigos";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";
import { dataPorExtenso } from "@/components/blog/artigo-layout";
import { Prancha } from "./prancha";

/* ---------------------------------------------------------------- */
/* III · Prova                                                       */
/* ---------------------------------------------------------------- */
export function Prova() {
  return (
    <Prancha nota={<>Prancha III<br />Prova<br /><strong>Dados reais</strong></>}>
      <h2 className="tr-h2">
        Primeiro, <em>testamos em nós.</em>
      </h2>
      <div className="tr-figura">
        <p className="tr-numero">0/12</p>
        <p className="tr-texto" style={{ margin: 0 }}>
          Perguntamos ao ChatGPT e ao Google quem faz IA e software sob
          encomenda em Belo Horizonte. A TimeLabs apareceu em 0 de 12 respostas.
          É esse teste que o Grifo faz para a sua marca.
        </p>
      </div>
      <p style={{ margin: "0 0 var(--sp-5)" }}>
        <Link className="tr-link" href="/blog/testamos-a-nossa-empresa-no-chatgpt">
          Ler o relato completo →
        </Link>
      </p>

      <div className="tr-reservado" style={{ marginBottom: "var(--sp-3)" }}>
        Espaço para captura real da tela do Grifo · radar de visibilidade em IA ·
        R$ 297/mês no plano Fundador
      </div>
      <div className="tr-reservado">
        Espaço para um caso de cliente (antes → depois, com números) · aguardando
        autorização do cliente
      </div>
    </Prancha>
  );
}

/* ---------------------------------------------------------------- */
/* IV · Método                                                       */
/* ---------------------------------------------------------------- */
const FASES = [
  {
    titulo: "Diagnosticamos",
    prazo: "Dias 1 a 7",
    texto: "Sentamos com a equipe e mapeamos o processo como ele acontece, não como deveria acontecer. Saímos com o gargalo nomeado e a oportunidade estimada.",
  },
  {
    titulo: "Desenhamos",
    prazo: "Com você na sala",
    texto: "Projetamos a solução junto com você. Cada passo é validado antes de escrever uma linha de código.",
  },
  {
    titulo: "Implementamos",
    prazo: "Primeiro sistema em 14 dias",
    texto: "Construímos, integramos e testamos em ambiente real, sem parar a operação do dia a dia.",
  },
  {
    titulo: "Acompanhamos",
    prazo: "6 meses inclusos",
    texto: "Monitoramos o resultado e ajustamos conforme a equipe e o negócio mudam.",
  },
] as const;

export function Metodo() {
  return (
    <Prancha nota={<>Prancha IV<br />Método<br /><strong>Quatro fases</strong></>}>
      <h2 className="tr-h2">
        Do mapeamento <em>à operação.</em>
      </h2>
      <ol className="tr-fases">
        {FASES.map((f, i) => (
          <li key={f.titulo}>
            <span className="tr-num">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h3 className="tr-h3">{f.titulo}</h3>
              <p className="tr-mono" style={{ color: "var(--gold-text)", margin: "0 0 var(--sp-1)" }}>
                {f.prazo}
              </p>
              <p className="tr-texto" style={{ margin: 0 }}>{f.texto}</p>
            </div>
          </li>
        ))}
      </ol>
    </Prancha>
  );
}

/* ---------------------------------------------------------------- */
/* V · Quem faz                                                      */
/* ---------------------------------------------------------------- */
// Só o que já é público no FAQ do site; o resto fica marcado para preencher.
const PESSOAS = [
  { nome: "Enzo Ferraz", iniciais: "EF", linha: null },
  { nome: "Francisco Fonseca", iniciais: "FF", linha: "Implantou sistemas em ambiente multinacional." },
  { nome: "Marcos Paes", iniciais: "MP", linha: null },
] as const;

export function QuemFaz() {
  return (
    <Prancha nota={<>Prancha V<br />Quem faz<br /><strong>Fundadores</strong></>}>
      <h2 className="tr-h2">
        Três pessoas, <em>nenhum intermediário.</em>
      </h2>
      <p className="tr-texto tr-suave">
        Quem faz o diagnóstico é quem constrói o sistema.
      </p>
      <div className="tr-pessoas">
        {PESSOAS.map((p) => (
          <div key={p.nome}>
            <div className="tr-monograma" aria-label={`Espaço para a foto de ${p.nome}`}>
              {p.iniciais}
            </div>
            <h3 className="tr-h3">{p.nome}</h3>
            {p.linha ? (
              <p className="tr-texto tr-suave" style={{ fontSize: 16 }}>{p.linha}</p>
            ) : (
              <p className="tr-mono tr-suave">[uma linha sobre a experiência — a preencher]</p>
            )}
          </div>
        ))}
      </div>
    </Prancha>
  );
}

/* ---------------------------------------------------------------- */
/* VI · Notas do laboratório (blog)                                  */
/* ---------------------------------------------------------------- */
export function Notas() {
  return (
    <Prancha nota={<>Prancha VI<br />Notas do laboratório<br /><strong>Blog</strong></>}>
      <h2 className="tr-h2">
        O que estamos <em>aprendendo.</em>
      </h2>
      <ul className="tr-notas">
        {ARTIGOS.slice(0, 3).map((a) => (
          <li key={a.slug}>
            <Link href={`/blog/${a.slug}`}>
              <p className="tr-mono tr-suave" style={{ margin: "0 0 var(--sp-1)" }}>
                {dataPorExtenso(a.data)} · {a.leitura} min de leitura
              </p>
              <h3 className="tr-h3">{a.titulo}</h3>
            </Link>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: "var(--sp-3)" }}>
        <Link className="tr-link" href="/blog">Todas as notas →</Link>
      </p>
    </Prancha>
  );
}

/* ---------------------------------------------------------------- */
/* VII · Conversa (único bloco escuro da página)                     */
/* ---------------------------------------------------------------- */
export function Conversa() {
  return (
    <Prancha
      className="tr-conversa"
      nota={<>Prancha VII<br />Próximo passo<br /><strong>30 minutos</strong></>}
    >
      <h2 className="tr-h1">
        Vamos conversar? <em>Sem compromisso.</em>
      </h2>
      <p className="tr-texto tr-suave">
        Você conta como o trabalho acontece. A gente sai com um plano: onde a IA
        resolve rápido, onde vale construir sistema sob medida e o retorno
        esperado de cada frente.
      </p>
      <div className="tr-acoes" style={{ marginBottom: 0 }}>
        <Button variant="mercury" href={LINK_AGENDAR}>
          Escolher um horário
        </Button>
        <a
          className="tr-link"
          style={{ color: "var(--mercury)" }}
          href={linkWhatsapp("Olá! Vi o site da TimeLabs e quero conversar.")}
          target="_blank"
          rel="noopener noreferrer"
        >
          Ou chamar no WhatsApp →
        </a>
      </div>
    </Prancha>
  );
}
