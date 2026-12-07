import type { Metadata } from "next";
import { Pagina } from "@/components/layout/pagina";
import { ESTILOS_TRATADO } from "@/components/tratado/estilos";
import { Abertura } from "@/components/tratado/abertura";
import { Conta } from "@/components/tratado/conta";
import { Prova, Metodo, QuemFaz, Notas, Conversa } from "@/components/tratado/secoes";

// Protótipo da home "Tratado". Não aparece no Google (noindex) e não substitui
// a home atual: serve para comparar as duas versões lado a lado.
export const metadata: Metadata = {
  title: "Protótipo · Tratado — TimeLabs",
  robots: { index: false, follow: false },
};

export default function TratadoPage() {
  return (
    <Pagina>
      <div className="tr">
        <p className="tr-aviso">Protótipo · não é a home oficial · espaços tracejados aguardam conteúdo real</p>
        <Abertura />
        <Conta />
        <Prova />
        <Metodo />
        <QuemFaz />
        <Notas />
        <Conversa />
      </div>
      <style>{ESTILOS_TRATADO}</style>
    </Pagina>
  );
}
