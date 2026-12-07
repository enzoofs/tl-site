import type { Metadata } from "next";
import Image from "next/image";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import SectionReveal from "@/components/ui/section-reveal";
import { ChamadaFinal } from "@/components/layout/secao";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";

export const metadata: Metadata = {
  title: "Sobre — TimeLabs",
  description:
    "Quem está por trás da TimeLabs. Founders, princípios e a razão pela qual existimos.",
  alternates: { canonical: "/sobre" },
};

type Founder = {
  initials: string;
  name: string;
  role: string;
  bio: string;
  bioPlaceholder?: boolean;
  photoUrl?: string;
};

const founders: Founder[] = [
  {
    initials: "EF",
    name: "Enzo Ferraz",
    role: "Founder & CEO",
    bio: "Analista com anos de vivência em logística nacional e internacional, começou a programar para resolver os gargalos da própria rotina. Descobriu que toda empresa carrega os mesmos nós — e que quase sempre dá para desatá-los.",
    photoUrl: "/assets/founders/enzo.jpg",
  },
  {
    initials: "FF",
    name: "Francisco Fonseca",
    role: "Co-fundador & COO",
    bio: "Engenheiro mecânico apaixonado por automação. Implantou sistemas em ambiente multinacional, onde aprendeu que processo bem desenhado vale mais que ferramenta cara. Traz para a TimeLabs o rigor de quem automatiza chão de fábrica.",
    photoUrl: "/assets/founders/francisco.jpg",
  },
  {
    initials: "MP",
    name: "Marcos Paes",
    role: "Co-fundador & CTO",
    bio: "Especialista em TI com anos de estrada. Trabalha com organização de dados para o setor de saúde suplementar, lidando com volume e criticidade que não perdoam improviso. É quem garante a base técnica.",
    photoUrl: "/assets/founders/marcos.jpg",
  },
];

const principios = [
  {
    title: "Resultado, não ferramenta genérica.",
    body: "Não empurramos plataforma pronta que serve qualquer empresa. Construímos ou configuramos exatamente o que resolve a sua operação — IA, sistema próprio, ou os dois. A escolha técnica é meio, nunca a oferta.",
  },
  {
    title: "Manutenção é parte do produto.",
    body: "Quando algo dá errado, a gente corrige. Quando o negócio muda, a gente adapta. Sem fatura surpresa, sem renegociação.",
  },
  {
    title: "Diagnóstico antes da proposta.",
    body: "Mapeamos a operação com a sua equipe antes de cobrar qualquer coisa. Se não conseguimos ajudar, dizemos. E indicamos quem consegue.",
  },
];

/* Foto do fundador no visual B: retângulo arredondado, preto e branco,
   ganha cor ao passar o mouse (igual à seção "Quem somos" da home). */
function FotoFundador({
  initials,
  photoUrl,
  name,
}: {
  initials: string;
  photoUrl?: string;
  name: string;
}) {
  return (
    <div className="founder-foto">
      {photoUrl ? (
        <Image src={photoUrl} alt={name} fill sizes="(max-width: 768px) 100vw, 33vw" />
      ) : (
        <span className="founder-initials">{initials}</span>
      )}
    </div>
  );
}

export default function SobrePage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <Header />
      <main id="main-content">
        {/* HERO */}
        <SectionReveal as="section">
          <div
            style={{
              position: "relative",
              isolation: "isolate",
              background: "var(--bg)",
              padding: "var(--sp-8) var(--sp-5) var(--sp-6)",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: 1080,
                margin: "0 auto",
              }}
            >
              <p className="eyebrow">Sobre</p>
              <h1 className="hl-gloock">Quem está por trás.</h1>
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
                Três pessoas, um método, uma razão de existir.
              </p>
            </div>
          </div>
        </SectionReveal>

        {/* FOUNDERS */}
        <SectionReveal as="section">
          <div
            style={{
              position: "relative",
              isolation: "isolate",
              background: "var(--bg-alt)",
              padding: "var(--sp-7) var(--sp-5)",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: 1080,
                margin: "0 auto",
              }}
            >
              <p className="eyebrow">Fundadores</p>
              <div className="founders-grid">
                {founders.map((f) => (
                  <article key={f.name} className="founder-card">
                    <FotoFundador
                      initials={f.initials}
                      photoUrl={f.photoUrl}
                      name={f.name}
                    />
                    <h2 className="founder-name">{f.name}</h2>
                    <p className="founder-role">{f.role}</p>
                    <p
                      className={
                        f.bioPlaceholder
                          ? "founder-bio founder-bio--placeholder"
                          : "founder-bio"
                      }
                    >
                      {f.bio}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* NARRATIVA — por que existimos */}
        <SectionReveal as="section">
          <div
            style={{
              position: "relative",
              isolation: "isolate",
              background: "var(--bg)",
              padding: "var(--sp-8) var(--sp-5)",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: 760,
                margin: "0 auto",
              }}
            >
              <p className="eyebrow">Por que existimos</p>
              <h2
                className="hl-gloock hl-mid"
                style={{ marginBottom: "var(--sp-4)" }}
              >
                Tempo é a única coisa que não volta.
              </h2>
              <div className="narrative-body">
                <p>
                  Mesmo assim, equipes inteiras gastam metade do dia
                  atualizando planilha, copiando dado de um sistema pra outro,
                  respondendo o mesmo e-mail toda semana. O trabalho que
                  importa fica pro fim do expediente, quando ninguém mais
                  aguenta pensar.
                </p>
                <p>
                  A TimeLabs nasce dessa constatação. Existe uma camada
                  inteira de trabalho que máquina faz melhor que gente —
                  desde que alguém com método ensine. Não é mágica. Não é
                  hype. É o resultado de olhar pra um processo com os olhos
                  de quem já viveu a operação.
                </p>
                <p>
                  Não vendemos hype de IA nem plataforma engessada que serve
                  qualquer empresa. Vendemos duas coisas: o julgamento pra
                  saber onde automação resolve rápido, e o software sob
                  medida pra quando não existe atalho pronto. No fim, o que
                  muda é o calendário do seu time — e a tranquilidade de que
                  processo crítico não depende de alguém se lembrar de
                  fazer.
                </p>
                <p>
                  A TimeLabs fica em Belo Horizonte (MG) e atende pelo site
                  timelabs.com.br. Não temos relação com outras empresas de
                  nome parecido, como a timelabs.dev ou a timelabs.in.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* PRINCÍPIOS */}
        <SectionReveal as="section">
          <div
            style={{
              position: "relative",
              isolation: "isolate",
              background: "var(--bg-alt)",
              padding: "var(--sp-7) var(--sp-5)",
            }}
          >
            <div
              style={{
                position: "relative",
                zIndex: 1,
                maxWidth: 1080,
                margin: "0 auto",
              }}
            >
              <p className="eyebrow">Princípios</p>
              <h2
                className="hl-gloock hl-mid"
                style={{ marginBottom: "var(--sp-5)" }}
              >
                No que acreditamos.
              </h2>
              <div className="principios-grid">
                {principios.map((p) => (
                  <div key={p.title} className="principio-card">
                    <h3 className="principio-title">{p.title}</h3>
                    <p className="principio-body">{p.body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* CTA */}
        <ChamadaFinal
          titulo="Quer entender se faz sentido pra sua operação?"
          texto="Uma conversa de 30 minutos para mapear a sua operação, antes de qualquer proposta."
          botoes={[{ rotulo: "Agendar conversa", href: "/#agendar" }]}
        />
      </main>
      <Footer />
      <WhatsAppFloat />

      <style>{`
        /* ---- FOUNDERS ---- */
        .founders-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--sp-5);
          margin-top: var(--sp-4);
        }
        .founder-card {
          text-align: left;
          color: var(--fg);
        }
        .founder-foto {
          position: relative;
          aspect-ratio: 4 / 5;
          border-radius: 20px;
          overflow: hidden;
          background: var(--paper);
          margin: 0 0 var(--sp-3);
          display: grid;
          place-items: center;
        }
        .founder-foto img {
          object-fit: cover;
          filter: grayscale(1) contrast(1.05);
          transition: filter .4s;
        }
        .founder-card:hover .founder-foto img { filter: none; }
        .founder-initials {
          font-family: var(--font-display);
          font-weight: 800;
          font-size: 56px;
          color: var(--mercury-deep);
        }
        .founder-name {
          font-family: var(--font-display);
          font-size: 26px;
          line-height: 1.15;
          color: var(--fg);
          margin: 0 0 4px;
          font-weight: 400;
        }
        .founder-role {
          font-family: var(--font-mono);
          font-size: 11px;
          letter-spacing: 2.5px;
          text-transform: uppercase;
          color: var(--gold-text);
          margin: 0 0 var(--sp-2);
        }
        .founder-bio {
          font-family: var(--font-body);
          font-size: 15px;
          line-height: 1.6;
          color: var(--fg);
          margin: 0;
        }
        .founder-bio--placeholder {
          font-family: var(--font-italic);
          color: var(--fg-soft);
          opacity: 0.7;
        }

        /* ---- NARRATIVE ---- */
        .narrative-body {
          font-family: var(--font-body);
          font-size: 18px;
          line-height: 1.7;
          color: var(--fg);
        }
        .narrative-body p {
          margin: 0 0 var(--sp-3);
        }
        .narrative-body p:last-child {
          margin-bottom: 0;
        }

        /* ---- PRINCÍPIOS ---- */
        .principios-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: var(--sp-5);
        }
        .principio-card {
          border-top: 1px solid var(--fg);
          padding-top: var(--sp-3);
        }
        .principio-title {
          font-family: var(--font-display);
          font-size: 24px;
          line-height: 1.2;
          color: var(--fg);
          margin: 0 0 var(--sp-2);
          font-weight: 400;
        }
        .principio-body {
          font-family: var(--font-body);
          font-size: 16px;
          line-height: 1.6;
          color: var(--fg);
          margin: 0;
        }

        /* ---- CTA ---- */
        /* ---- RESPONSIVE ---- */
        @media (max-width: 1024px) {
          .founders-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: var(--sp-4);
          }
          .principios-grid {
            grid-template-columns: 1fr;
            gap: var(--sp-4);
          }
        }
        @media (max-width: 768px) {
          .founders-grid {
            grid-template-columns: 1fr;
            gap: var(--sp-5);
          }
          .founder-foto {
            aspect-ratio: 1 / 1;
          }
        }
      `}</style>
    </>
  );
}
