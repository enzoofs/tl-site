import { Footer } from "@/components/layout/footer";
import { WhatsAppFloat } from "@/components/ui/whatsapp-float";
import { HomeNova } from "@/components/home-nova/home-nova";
import { ESTRUTURA } from "@/components/home-nova/estrutura";
import { PELE_B } from "@/components/home-nova/pele-b";
import { PadraoAzulejo } from "@/components/home-nova/padroes";
import { bricolage } from "@/components/home-nova/fonte";
import { Agenda } from "@/components/home-nova/agenda";

// Home (overhaul de 07/12/2026): estrutura padrão com a pele B
// (Bricolage Grotesque + azulejo, paleta TimeLabs). Protótipo de origem:
// /labs/home-b. O rodapé continua o do resto do site.
export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Pular para o conteúdo
      </a>
      <HomeNova
        className={`hn-b ${bricolage.variable}`}
        estilos={ESTRUTURA + PELE_B}
        Padrao={PadraoAzulejo}
        agenda={<Agenda />}
        faqJsonLd
      />
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
