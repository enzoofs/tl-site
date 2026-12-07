import type { Metadata } from "next";
import { Pagina } from "@/components/layout/pagina";
import { Secao, ChamadaFinal } from "@/components/layout/secao";
import { CartaoProjeto } from "@/components/home-nova/home-nova";
import { PROJETOS } from "@/components/home-nova/conteudo";
import { ESTRUTURA } from "@/components/home-nova/estrutura";
import { PELE_B } from "@/components/home-nova/pele-b";
import { linkWhatsapp } from "@/lib/contato";

export const metadata: Metadata = {
  title: "Projetos e produtos próprios — TimeLabs",
  description:
    "Além dos projetos sob encomenda, a TimeLabs desenvolve produtos próprios: Grifo, Seu Bloco, Gerador de Conteúdo e Na Régua. Veja o que já está no ar e o que está em desenvolvimento.",
  alternates: { canonical: "/projetos" },
};

export default function ProjetosPage() {
  return (
    <Pagina>
      <Secao topo>
        <p className="eyebrow">Projetos</p>
        <h1 className="hl-gloock">Estamos construindo produtos próprios.</h1>
        <p
          style={{
            fontFamily: "var(--font-italic)",
            fontSize: "clamp(22px, 2.6vw, 32px)",
            lineHeight: 1.3,
            color: "var(--fg-soft)",
            margin: "var(--sp-2) 0 0",
            maxWidth: 720,
          }}
        >
          Além dos projetos sob encomenda, a TimeLabs desenvolve ferramentas
          que resolvem problemas que a gente mesmo encontrou.
        </p>
      </Secao>

      {/* Mesmos cartões com print da home (components/home-nova) */}
      <div className="hn hn-b">
        <section className="hn-secao" style={{ paddingTop: 0 }}>
          <div className="hn-projetos">
            {PROJETOS.map((p) => <CartaoProjeto key={p.nome} p={p} />)}
          </div>
          <p className="hn-texto" style={{ marginTop: 40 }}>
            Outros projetos estão em desenvolvimento neste momento e serão
            anunciados aqui quando estiverem prontos.
          </p>
        </section>
        <style>{ESTRUTURA + PELE_B}</style>
      </div>

      <ChamadaFinal
        titulo="Quer acompanhar de perto?"
        texto="Fale com a gente: se algum desses produtos resolve um problema seu, ou se você tem um problema que ainda não tem produto, a conversa é bem-vinda."
        botoes={[
          {
            rotulo: "Chamar no WhatsApp",
            href: linkWhatsapp("Olá! Vi a página de projetos da TimeLabs e quero conversar."),
          },
        ]}
      />
    </Pagina>
  );
}
