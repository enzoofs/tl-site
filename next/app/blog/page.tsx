import type { Metadata } from "next";
import Link from "next/link";
import { Pagina } from "@/components/layout/pagina";
import { Secao } from "@/components/layout/secao";
import { ARTIGOS } from "@/lib/artigos";
import { dataPorExtenso } from "@/components/blog/artigo-layout";

export const metadata: Metadata = {
  title: "Blog — IA, automação e visibilidade de marca — TimeLabs",
  description:
    "Artigos da TimeLabs, de Belo Horizonte, sobre IA, automação de processos e como as marcas aparecem (ou não) nas respostas do ChatGPT e do Google.",
  alternates: { canonical: "/blog" },
};

// Cabeçalho e lista na mesma coluna de 760px (mesmo eixo), textura discreta.
export default function BlogPage() {
  return (
    <Pagina>
      <Secao topo maxWidth={760} fundo="var(--bg-alt)" leitura>
        <p className="eyebrow">Blog</p>
        <h1 className="hl-gloock hl-mid">O que estamos aprendendo.</h1>
        <p className="blog-intro">
          IA, automação e visibilidade de marca, com dados da nossa própria casa.
        </p>

        <div className="blog-lista">
          {ARTIGOS.map((a) => (
            <article key={a.slug} className="blog-item">
              <p className="blog-meta">
                {dataPorExtenso(a.data)} · {a.leitura} min de leitura
              </p>
              <h2 className="blog-titulo">
                <Link href={`/blog/${a.slug}`}>{a.titulo}</Link>
              </h2>
              <p className="blog-descricao">{a.descricao}</p>
              <Link href={`/blog/${a.slug}`} className="blog-ler" aria-hidden="true" tabIndex={-1}>
                Ler artigo →
              </Link>
            </article>
          ))}
        </div>
      </Secao>

      <style>{`
        .blog-intro {
          font-family: var(--font-italic);
          font-style: italic;
          font-size: clamp(20px, 2vw, 26px);
          line-height: 1.35;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-6);
        }
        .blog-item {
          border-top: 1px solid var(--paper-soft);
          padding: var(--sp-4) 0 var(--sp-5);
        }
        .blog-meta {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-2);
        }
        .blog-titulo {
          font-family: var(--font-display);
          font-weight: 400;
          font-size: clamp(24px, 2.4vw, 30px);
          line-height: 1.2;
          margin: 0 0 var(--sp-2);
        }
        .blog-titulo a { color: var(--fg); text-decoration: none; }
        .blog-titulo a:hover { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
        .blog-descricao {
          font-size: 18px;
          line-height: 1.65;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-2);
        }
        .blog-ler {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--gold-text);
          text-decoration: none;
        }
        .blog-ler:hover { text-decoration: underline; text-underline-offset: 3px; }
      `}</style>
    </Pagina>
  );
}
