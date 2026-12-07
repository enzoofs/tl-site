import type { Metadata } from "next";
import Link from "next/link";
import { Pagina } from "@/components/layout/pagina";
import { ChamadaFinal } from "@/components/layout/secao";
import { JsonLd } from "@/components/ui/json-ld";
import { ARTIGOS, type Artigo } from "@/lib/artigos";
import { linkWhatsapp } from "@/lib/contato";

const BASE_URL = "https://timelabs.com.br";

function acharArtigo(slug: string): Artigo {
  const a = ARTIGOS.find((x) => x.slug === slug);
  if (!a) throw new Error(`Artigo não encontrado: ${slug}`);
  return a;
}

/** Metadata do artigo (título, descrição e canonical). */
export function metadataDoArtigo(slug: string): Metadata {
  const a = acharArtigo(slug);
  return {
    title: `${a.titulo} — TimeLabs`,
    description: a.descricao,
    alternates: { canonical: `/blog/${a.slug}` },
  };
}

/** Formata AAAA-MM-DD como "19 de novembro de 2026". */
export function dataPorExtenso(iso: string): string {
  const [ano, mes, dia] = iso.split("-").map(Number);
  return new Date(ano, mes - 1, dia).toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/** Casca de um artigo: cabeçalho, texto (children) e chamada final.
 *  Coluna única de leitura, sem textura de fundo, com estilos próprios
 *  (antes dependia de .narrative-body, que só existia na página /sobre). */
export function ArtigoLayout({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const a = acharArtigo(slug);
  return (
    <Pagina>
      <JsonLd
        dados={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: a.titulo,
          description: a.descricao,
          datePublished: a.data,
          mainEntityOfPage: `${BASE_URL}/blog/${a.slug}`,
          author: { "@type": "Person", name: a.autor },
          publisher: { "@type": "Organization", name: "TimeLabs", url: BASE_URL },
        }}
      />
      <article className="artigo">
        <header>
          <p className="artigo-meta">
            <Link href="/blog">← Blog</Link>
            <span aria-hidden="true"> · </span>
            {dataPorExtenso(a.data)}
            <span aria-hidden="true"> · </span>
            {a.leitura} min de leitura
          </p>
          <h1 className="artigo-titulo">{a.titulo}</h1>
          <p className="artigo-linha-fina">{a.descricao}</p>
          <p className="artigo-autor">Por {a.autor}, TimeLabs</p>
        </header>

        <div className="artigo-corpo">{children}</div>

        <footer className="artigo-pe">
          <Link href="/blog">← Todos os artigos</Link>
        </footer>
      </article>

      <ChamadaFinal
        titulo="Quer saber como a IA enxerga a sua marca?"
        texto="O Grifo faz esse mesmo teste para a sua empresa e entrega o plano do que ajustar."
        botoes={[
          { rotulo: "Conhecer o Grifo", href: "/grifo" },
          {
            rotulo: "Chamar no WhatsApp",
            href: linkWhatsapp("Olá! Li o blog da TimeLabs e quero meu diagnóstico do Grifo."),
          },
        ]}
      />

      <style>{`
        /* Coluna de leitura: ~65 caracteres por linha, fundo liso */
        .artigo {
          background: var(--bg-alt);
          padding: var(--sp-8) var(--sp-5) var(--sp-7);
        }
        .artigo > * {
          max-width: 680px;
          margin-left: auto;
          margin-right: auto;
        }
        .artigo-meta {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-3);
        }
        .artigo-meta a {
          color: var(--gold-text);
          text-decoration: none;
        }
        .artigo-meta a:hover { text-decoration: underline; text-underline-offset: 3px; }
        .artigo-titulo {
          font-family: var(--font-display);
          font-weight: 800;
          font-stretch: 78%;
          font-size: clamp(38px, 4.8vw, 64px);
          line-height: 0.98;
          letter-spacing: -0.035em;
          text-wrap: balance;
          color: var(--fg);
          margin: 0 0 var(--sp-3);
        }
        .artigo-linha-fina {
          font-family: var(--font-italic);
          font-size: clamp(20px, 2vw, 24px);
          line-height: 1.4;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-3);
        }
        .artigo-autor {
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--fg-soft);
          margin: 0 0 var(--sp-5);
          padding-bottom: var(--sp-4);
          border-bottom: 1px solid var(--paper-soft);
        }

        /* Corpo do texto */
        .artigo-corpo {
          font-family: var(--font-body);
          font-size: clamp(18px, 0.6vw + 12px, 20px);
          line-height: 1.75;
          color: var(--fg);
        }
        .artigo-corpo p { margin: 0 0 1.2em; }
        /* Subtítulos: os artigos usam hl-gloock hl-mid (até 72px); aqui viram
           escala de leitura. !important vence a regra mobile do globals.css */
        .artigo-corpo h2,
        .artigo-corpo h2.hl-gloock {
          font-family: var(--font-display);
          font-size: clamp(26px, 2.6vw, 34px) !important;
          line-height: 1.2;
          margin: 2.2em 0 0.6em !important;
        }
        .artigo-corpo h3 {
          font-family: var(--font-display);
          font-size: 22px;
          line-height: 1.3;
          margin: 1.8em 0 0.5em;
        }
        .artigo-corpo ul,
        .artigo-corpo ol {
          margin: 0 0 1.2em;
          padding-left: 1.3em;
        }
        .artigo-corpo ul { list-style: disc; }
        .artigo-corpo ol { list-style: decimal; }
        .artigo-corpo li { margin-bottom: 0.5em; padding-left: 0.2em; }
        .artigo-corpo li::marker { color: var(--gold-text); }
        .artigo-corpo strong { font-weight: 700; }
        .artigo-corpo a {
          color: var(--gold-text);
          text-decoration: underline;
          text-underline-offset: 3px;
        }
        .artigo-corpo blockquote {
          margin: 1.5em 0;
          padding-left: 1em;
          border-left: 2px solid var(--mercury);
          font-style: italic;
          color: var(--fg-soft);
        }
        .artigo-pe {
          margin-top: var(--sp-6);
          padding-top: var(--sp-3);
          border-top: 1px solid var(--paper-soft);
          font-family: var(--font-mono);
          font-size: 12px;
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .artigo-pe a { color: var(--gold-text); text-decoration: none; }
        .artigo-pe a:hover { text-decoration: underline; text-underline-offset: 3px; }

        @media (max-width: 639px) {
          .artigo { padding: var(--sp-5) var(--sp-2) var(--sp-6); }
        }
      `}</style>
    </Pagina>
  );
}
