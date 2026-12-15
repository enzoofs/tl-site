import Link from "next/link";
import { LINK_AGENDAR } from "@/lib/contato";
import { Marca } from "./marca";

// Cabeçalho do site no visual B (dez/2026): o mesmo em todas as páginas,
// inclusive na home. Sem JavaScript: no celular o menu é um <details>.
// Estilos em globals.css (bloco "CABEÇALHO").
const LINKS = [
  { rotulo: "Projetos", href: "/projetos" },
  { rotulo: "Soluções", href: "/solucoes" },
  { rotulo: "Sobre", href: "/sobre" },
  { rotulo: "Blog", href: "/blog" },
] as const;

export function Header() {
  return (
    <header className="tl-nav">
      <Link href="/" className="tl-marca" aria-label="TimeLabs, página inicial">
        <Marca className="tl-marca-desenho" />
      </Link>
      <nav className="tl-menu" aria-label="Principal">
        {LINKS.map((l) => (
          <Link key={l.href} href={l.href}>{l.rotulo}</Link>
        ))}
        <a href={LINK_AGENDAR} className="tl-nav-botao">Agendar conversa</a>
      </nav>
      <details className="tl-menu-celular">
        <summary aria-label="Abrir menu">Menu</summary>
        <nav aria-label="Principal (celular)">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href}>{l.rotulo}</Link>
          ))}
          <a href={LINK_AGENDAR} className="tl-nav-botao tl-nav-botao-mel">Agendar conversa</a>
        </nav>
      </details>
    </header>
  );
}
