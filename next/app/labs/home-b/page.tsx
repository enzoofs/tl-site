import type { Metadata } from "next";
import { HomeNova } from "@/components/home-nova/home-nova";
import { ESTRUTURA } from "@/components/home-nova/estrutura";
import { PELE_B } from "@/components/home-nova/pele-b";
import { PadraoAzulejo } from "@/components/home-nova/padroes";
import { bricolage } from "@/components/home-nova/fonte";

// Protótipo B da home nova: "Padrão com tempero". Fora do Google (noindex).
export const metadata: Metadata = {
  title: "Protótipo B · Padrão com tempero — TimeLabs",
  robots: { index: false, follow: false },
};

export default function HomeB() {
  return (
    <HomeNova
      className={`hn-b ${bricolage.variable}`}
      estilos={ESTRUTURA + PELE_B}
      Padrao={PadraoAzulejo}
      aviso="Protótipo B: mesma estrutura, com a fonte e o azulejo da mistura."
    />
  );
}
