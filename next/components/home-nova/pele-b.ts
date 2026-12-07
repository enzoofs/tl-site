// Pele B, "Padrão com tempero": a mesma estrutura com a tipografia da
// "mistura" (Bricolage Grotesque), papel mais claro, botões redondos e o
// azulejo de linhas claras como detalhe. Paleta TimeLabs mantida.

export const PELE_B = `
/* desliga grão e vinheta do site atual só nesta rota (igual à /labs/mistura) */
body::before, body::after { display: none !important; }
body { background: #faf8f2; }

.hn-b {
  --hn-fundo: #faf8f2;
  --hn-fundo-2: #efe9da;
  --hn-cartao: #ffffff;
  --hn-tinta: #2b2520;
  --hn-tinta-2: #6b6258;
  --hn-linha: #e6e0d0;
  --hn-linha-forte: #d3ccb9;
  --hn-mel: #e0b03a;
  --hn-mel-escuro: #8a5f0a;
  --hn-raio: 20px;
  --hn-raio-botao: 999px;
  --hn-fonte-titulo: var(--hn-bricolage), system-ui, sans-serif;
  --hn-fonte-texto: var(--hn-bricolage), system-ui, sans-serif;
  --hn-fonte-olho: var(--hn-bricolage), system-ui, sans-serif;
  --hn-fonte-botao: var(--hn-bricolage), system-ui, sans-serif;
  --hn-olho-espaco: 0.08em;
  /* marcador da linha do tempo: bolinha */
  --hn-marcador: circle(50%);
}
.hn-b .hn-h1, .hn-b .hn-h2 { font-weight: 800; font-stretch: 78%; letter-spacing: -0.035em; line-height: 0.95; }
.hn-b .hn-h3, .hn-b .hn-nome, .hn-b .hn-quando { font-weight: 700; font-stretch: 85%; letter-spacing: -0.02em; }
.hn-b .hn-marca { font-weight: 800; font-stretch: 75%; letter-spacing: -0.03em; }
.hn-b .hn-olho, .hn-b .hn-papel, .hn-b .hn-selo, .hn-b .hn-rotulo { font-weight: 600; }
.hn-b .hn-perguntas summary { font-weight: 600; font-size: 20px; }
.hn-b .hn-hero-painel { background: #2b2520; }
`;
