// Pele A, "Atual enxuto": a identidade do site no ar (Gloock nos títulos,
// IBM Plex Serif no texto, Plex Mono nos rótulos, papel #EFE9DA, mel e
// hexágonos), só que com bem menos camadas na tela.
// As fontes já vêm do layout raiz (variáveis --font-*).

export const PELE_A = `
.hn-a {
  --hn-fundo: #EFE9DA;
  --hn-fundo-2: #FAF8F2;
  --hn-cartao: #FAF8F2;
  --hn-tinta: #2B2520;
  --hn-tinta-2: #5f574e;
  --hn-linha: #DFDACB;
  --hn-linha-forte: #cdc6b4;
  --hn-mel: #E0B03A;
  --hn-mel-escuro: #8A5F0A;
  --hn-raio: 6px;
  --hn-raio-botao: 2px;
  --hn-fonte-titulo: var(--font-gloock), Georgia, serif;
  --hn-fonte-texto: var(--font-ibm-plex-serif), Georgia, serif;
  --hn-fonte-olho: var(--font-ibm-plex-mono), monospace;
  --hn-fonte-botao: var(--font-ibm-plex-mono), monospace;
  --hn-olho-espaco: 0.3em;
  /* marcador da linha do tempo: hexágono */
  --hn-marcador: polygon(50% 0, 100% 25%, 100% 75%, 50% 100%, 0 75%, 0 25%);
}
.hn-a .hn-botao { font-size: 13px; letter-spacing: 0.14em; text-transform: uppercase; }
.hn-a .hn-h1 { font-weight: 400; }
.hn-a .hn-h1 em { font-family: var(--font-instrument-serif); }
.hn-a .hn-faixa { border-top: 1px solid var(--hn-linha); border-bottom: 1px solid var(--hn-linha); }
.hn-a .hn-hero-painel { background: #F5F0E3; border: 1px solid var(--hn-linha); }
.hn-a .hn-fecho .hn-fecho-caixa { background: #EFE9DA; }
`;
