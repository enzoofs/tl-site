import Button from "@/components/ui/button";
import { LINK_AGENDAR } from "@/lib/contato";
import { Prancha } from "./prancha";

// As três promessas que já estão no site (seção Compromissos).
const PROMESSAS = [
  { numero: "7 dias", texto: "do briefing ao diagnóstico assinado" },
  { numero: "2 semanas", texto: "da assinatura ao primeiro sistema rodando" },
  { numero: "6 meses", texto: "de manutenção inclusa depois do go-live" },
] as const;

/** Linha de fluxo dourada que se desenha uma vez e termina num selo hexagonal. */
function LinhaDeFluxo() {
  return (
    <svg className="tr-fluxo" viewBox="0 0 760 56" aria-hidden="true">
      <path d="M0 40 L120 40 L150 14 L260 14 L290 40 L420 40 L450 14 L560 14 L590 40 L700 40" />
      <polygon points="730,26 742,33 742,47 730,54 718,47 718,33" />
    </svg>
  );
}

export function Abertura() {
  return (
    <Prancha
      className="tr-abertura"
      nota={
        <>
          Prancha I<br />
          TimeLabs · Belo Horizonte<br />
          <strong>Rev. 2026.11</strong>
        </>
      }
    >
      <h1 className="tr-h1">
        Sua equipe perde horas todo dia. <em>Nós devolvemos — por escrito.</em>
      </h1>
      <p className="tr-texto">
        Consultoria de IA e software sob encomenda. Você conta como o trabalho
        acontece hoje; saímos da conversa com um plano: o que a IA resolve, o
        que precisa de sistema próprio e o retorno esperado de cada frente.
      </p>
      <div className="tr-acoes">
        <Button variant="primary" href={LINK_AGENDAR}>
          Agendar conversa de 30 min
        </Button>
        <a className="tr-link" href="#conta">
          Fazer a conta primeiro →
        </a>
      </div>
      <ul className="tr-promessas">
        {PROMESSAS.map((p) => (
          <li key={p.numero}>
            <b>{p.numero}</b>
            <span className="tr-mono tr-suave">{p.texto}</span>
          </li>
        ))}
      </ul>
      <LinhaDeFluxo />
    </Prancha>
  );
}
