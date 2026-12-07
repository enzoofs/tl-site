import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/ui/json-ld";
import { LINK_AGENDAR, linkWhatsapp } from "@/lib/contato";
import { FRENTES, PASSOS, PERGUNTAS, PESSOAS, PROJETOS, TAREFAS, type Projeto } from "./conteudo";

// Home nova: estrutura "padrão" (hero → projetos → serviços → método → equipe
// → perguntas → contato). O visual vem de fora: cada protótipo passa a sua
// folha de estilos e o seu padrão decorativo (colmeia na A, azulejo na B).

type Props = {
  /** classe extra no topo (ex.: variável de fonte do next/font) */
  className?: string;
  /** CSS do protótipo (classes hn-*) */
  estilos: string;
  /** padrão decorativo; "escuro" = desenhado sobre fundo grafite */
  Padrao: (props: { id: string; escuro?: boolean }) => ReactNode;
  /** faixa de aviso no topo (protótipos) */
  aviso?: string;
  /** agenda do Cal.com dentro do bloco de contato (só na home oficial) */
  agenda?: ReactNode;
  /** publica o FAQ como JSON-LD (só na home oficial, para não duplicar no Google) */
  faqJsonLd?: boolean;
};

// Links do menu (os de "#" são seções desta página)
const MENU = [
  { rotulo: "Projetos", href: "#projetos" },
  { rotulo: "O que fazemos", href: "#o-que-fazemos" },
  { rotulo: "Soluções", href: "/solucoes" },
  { rotulo: "Quem somos", href: "#quem-somos" },
  { rotulo: "Blog", href: "/blog" },
] as const;

function CartaoProjeto({ p }: { p: Projeto }) {
  const conteudo = (
    <>
      <div className={`hn-print${p.imagem ? "" : " hn-print-vazio"}`}>
        {p.imagem ? (
          <Image
            src={p.imagem}
            alt={`Tela do ${p.nome}`}
            fill
            sizes="(max-width: 960px) 100vw, 50vw"
          />
        ) : (
          <span className="hn-print-falta">print aqui</span>
        )}
      </div>
      <div className="hn-projeto-texto">
        <p className="hn-selo" data-situacao={p.situacao}>{p.situacao}</p>
        <h3 className="hn-h3">{p.nome}</h3>
        <p className="hn-texto">{p.texto}</p>
        {p.href && <span className="hn-link">Conhecer o {p.nome} →</span>}
      </div>
    </>
  );
  // Projeto com página vira link inteiro; sem página fica só o cartão
  return p.href ? (
    <Link href={p.href} className="hn-projeto">{conteudo}</Link>
  ) : (
    <article className="hn-projeto">{conteudo}</article>
  );
}

export function HomeNova({ className = "", estilos, Padrao, aviso, agenda, faqJsonLd = false }: Props) {
  return (
    <div className={`hn ${className}`}>
      {aviso && <p className="hn-aviso">{aviso}</p>}

      <header className="hn-nav">
        <Link href="/" className="hn-marca" aria-label="TimeLabs, página inicial">
          tı<span className="hn-marca-ponto" aria-hidden="true" />meLabs
        </Link>
        <nav className="hn-menu" aria-label="Principal">
          {MENU.map((m) => <a key={m.href} href={m.href}>{m.rotulo}</a>)}
          <a href={LINK_AGENDAR} className="hn-botao">Agendar conversa</a>
        </nav>
        {/* Menu do celular: <details> abre e fecha sem JavaScript */}
        <details className="hn-menu-celular">
          <summary aria-label="Abrir menu">Menu</summary>
          <nav aria-label="Principal (celular)">
            {MENU.map((m) => <a key={m.href} href={m.href}>{m.rotulo}</a>)}
            <Link href="/sobre">Sobre</Link>
            <a href={LINK_AGENDAR} className="hn-botao hn-botao-mel">Agendar conversa</a>
          </nav>
        </details>
      </header>

      <main id="main-content">
        {/* 1. Hero: uma frase, um parágrafo, dois botões e um produto real */}
        <section className="hn-hero">
          <div className="hn-hero-texto">
            <p className="hn-olho">IA e software sob encomenda · Belo Horizonte</p>
            <h1 className="hn-h1">A gente tira o trabalho repetitivo da sua equipe.</h1>
            <p className="hn-lede">
              Consultoria de IA e sistemas feitos sob medida. Em 30 minutos de conversa
              achamos onde vale automatizar, e depois construímos.
            </p>
            <div className="hn-acoes">
              <a href={LINK_AGENDAR} className="hn-botao hn-botao-mel">Agendar conversa de 30 min</a>
              <a href="#projetos" className="hn-botao hn-botao-claro">Ver o que já fizemos</a>
            </div>
          </div>
          <div className="hn-hero-painel">
            <Padrao id="hn-padrao-hero" />
            <div className="hn-hero-print">
              <Image
                src="/assets/prints/grifo/radar.webp"
                alt="Tela do Grifo mostrando o radar de visibilidade de uma empresa fictícia nas IAs"
                fill
                priority
                sizes="(max-width: 960px) 100vw, 55vw"
              />
            </div>
          </div>
        </section>

        {/* 2. Projetos: a vitrine que faltava */}
        <section className="hn-secao" id="projetos">
          <p className="hn-olho">Projetos</p>
          <h2 className="hn-h2">O que já construímos</h2>
          <div className="hn-projetos">
            {PROJETOS.map((p) => <CartaoProjeto key={p.nome} p={p} />)}
          </div>
        </section>

        {/* 3. O que fazemos */}
        <div className="hn-faixa">
          <section className="hn-secao" id="o-que-fazemos">
            <p className="hn-olho">O que fazemos</p>
            <h2 className="hn-h2">Duas formas de devolver tempo à sua equipe</h2>
            <div className="hn-frentes">
              {FRENTES.map((f) => (
                <div key={f.titulo}>
                  <h3 className="hn-h3">{f.titulo}</h3>
                  <p className="hn-texto">{f.texto}</p>
                </div>
              ))}
            </div>
            <p className="hn-rotulo">Alguns exemplos</p>
            <ul className="hn-tarefas">
              {TAREFAS.map((t) => <li key={t}>{t}</li>)}
            </ul>
          </section>
        </div>

        {/* 4. Como trabalhamos */}
        <section className="hn-secao" id="como">
          <p className="hn-olho">Como trabalhamos</p>
          <h2 className="hn-h2">Do primeiro papo ao sistema rodando</h2>
          <ol className="hn-passos">
            {PASSOS.map((s) => (
              <li key={s.quando}>
                <span className="hn-quando">{s.quando}</span>
                <p className="hn-texto">{s.texto}</p>
              </li>
            ))}
          </ol>
        </section>

        {/* 5. Quem somos */}
        <div className="hn-faixa">
          <section className="hn-secao" id="quem-somos">
            <p className="hn-olho">Quem somos</p>
            <h2 className="hn-h2">Quem conversa com você é quem constrói</h2>
            <ul className="hn-pessoas">
              {PESSOAS.map((p) => (
                <li key={p.nome}>
                  <div className="hn-foto">
                    <Image src={p.foto} alt={p.nome} fill sizes="(max-width: 960px) 100vw, 33vw" />
                  </div>
                  <p className="hn-nome">{p.nome}</p>
                  <p className="hn-papel">{p.papel}</p>
                  <p className="hn-texto">{p.linha}</p>
                </li>
              ))}
            </ul>
            <Link href="/sobre" className="hn-link">Mais sobre a TimeLabs →</Link>
          </section>
        </div>

        {/* 6. Perguntas: fechadas por padrão, para não virar paredão de texto */}
        <section className="hn-secao" id="perguntas">
          {faqJsonLd && (
            <JsonLd
              dados={{
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: PERGUNTAS.map((q) => ({
                  "@type": "Question",
                  name: q.p,
                  acceptedAnswer: { "@type": "Answer", text: q.r },
                })),
              }}
            />
          )}
          <p className="hn-olho">Perguntas</p>
          <h2 className="hn-h2">O que mais perguntam</h2>
          <div className="hn-perguntas">
            {PERGUNTAS.map((q) => (
              <details key={q.p}>
                <summary>{q.p}</summary>
                <p className="hn-texto">{q.r}</p>
              </details>
            ))}
          </div>
        </section>

        {/* 7. Contato */}
        <section className="hn-fecho" id="agendar">
          <Padrao id="hn-padrao-fecho" escuro />
          <div className={`hn-fecho-caixa${agenda ? " hn-fecho-com-agenda" : ""}`}>
            <h2 className="hn-h2">Qual tarefa toma o tempo da sua equipe?</h2>
            <p className="hn-lede">
              Conta pra gente em 30 minutos. Você sai com um plano por escrito: o que a
              IA resolve, o que precisa de sistema próprio e quanto tempo isso devolve.
            </p>
            <div className="hn-acoes">
              {/* Com a agenda logo abaixo, o botão de agendar seria redundante */}
              {!agenda && <a href={LINK_AGENDAR} className="hn-botao hn-botao-mel">Agendar conversa</a>}
              <a
                href={linkWhatsapp("Olá! Quero mostrar uma tarefa repetitiva da minha empresa.")}
                className="hn-botao hn-botao-claro"
                target="_blank"
                rel="noopener noreferrer"
              >
                Chamar no WhatsApp
              </a>
            </div>
            {agenda}
          </div>
        </section>
      </main>

      <style>{estilos}</style>
    </div>
  );
}
