import type { Metadata } from "next";
import { HomeNova } from "@/components/home-nova/home-nova";
import { ESTRUTURA } from "@/components/home-nova/estrutura";
import { PELE_A } from "@/components/home-nova/pele-a";
import { PadraoColmeia } from "@/components/home-nova/padroes";

// Protótipo A da home nova: "Atual enxuto". Fora do Google (noindex).
export const metadata: Metadata = {
  title: "Protótipo A · Atual enxuto — TimeLabs",
  robots: { index: false, follow: false },
};

export default function HomeA() {
  return (
    <HomeNova
      className="hn-a"
      estilos={ESTRUTURA + PELE_A}
      Padrao={PadraoColmeia}
      aviso="Protótipo A: identidade atual, estrutura enxuta."
    />
  );
}
