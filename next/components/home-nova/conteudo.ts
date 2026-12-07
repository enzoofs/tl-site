// Conteúdo da home nova (overhaul de 07/12/2026).
// Os dois protótipos (/labs/home-a e /labs/home-b) usam ESTE mesmo texto:
// assim a comparação é só de visual, não de conteúdo.

export type Projeto = {
  nome: string;
  situacao: "No ar" | "Em desenvolvimento" | "Em breve";
  texto: string;
  /** Página do projeto; sem link = ainda não tem página pública */
  href?: string;
  /** Print do produto (1600x1000, preenche o quadro); sem print = caixa "print aqui" */
  imagem?: string;
};

export const PROJETOS: readonly Projeto[] = [
  {
    nome: "Grifo",
    situacao: "No ar",
    texto:
      "Mede como a sua marca aparece no ChatGPT, no Gemini e no Google, monta o plano de ações e escreve os artigos para aparecer mais.",
    href: "/grifo",
    imagem: "/assets/prints/grifo/plano-de-acoes.webp",
  },
  {
    nome: "Seu Bloco",
    situacao: "No ar",
    texto:
      "Sistema para blocos de carnaval organizarem ensaios, presença e cobrança, com acesso próprio para cada bloco.",
    href: "/seubloco",
    imagem: "/assets/prints/seubloco/telas.webp",
  },
  {
    nome: "Gerador de Conteúdo",
    situacao: "Em desenvolvimento",
    texto:
      "Cria texto, arte e hashtags de posts a partir de um briefing. Uma pessoa aprova e a publicação no Instagram sai sozinha.",
    imagem: "/assets/prints/gerador/aprovacao.webp",
  },
  {
    nome: "Na Régua",
    situacao: "Em breve",
    texto:
      "App Android para motoristas de aplicativo: avisa na hora se a corrida paga o mínimo que você definiu.",
    imagem: "/assets/prints/naregua/telas.webp",
  },
];

export const FRENTES = [
  {
    titulo: "Consultoria de IA",
    texto:
      "Mapeamos onde a IA resolve de verdade e ligamos agentes às ferramentas que a sua equipe já usa. Você sai sabendo o que automatizar primeiro.",
  },
  {
    titulo: "Software sob encomenda",
    texto:
      "Quando não existe ferramenta pronta para o seu processo, a gente constrói. Sistema seu, sem mensalidade de plataforma genérica.",
  },
] as const;

// Exemplos curtos (vieram do bloco de integrações do site atual)
export const TAREFAS = [
  "Emitir cobrança pelo WhatsApp",
  "Ler PDF de nota fiscal",
  "Consolidar pedidos do Mercado Livre",
  "Responder mensagens repetidas",
  "Atualizar planilhas",
  "Avisar o time quando algo trava",
] as const;

// A sequência de um projeto (mesmas promessas do site atual)
export const PASSOS = [
  { quando: "Dia 1", texto: "Conversa de 30 minutos. Você conta como o trabalho acontece hoje." },
  { quando: "Dia 7", texto: "Diagnóstico por escrito: o que a IA resolve e o que pede sistema próprio." },
  { quando: "Dia 14", texto: "Primeira automação rodando na operação de verdade." },
  { quando: "Depois", texto: "Manutenção inclusa, com ajustes quando o negócio muda." },
] as const;

export const PESSOAS = [
  {
    nome: "Enzo Ferraz",
    papel: "Fundador e CEO",
    linha: "Veio da logística e começou a programar para resolver os gargalos da própria rotina.",
    foto: "/assets/founders/enzo.jpg",
  },
  {
    nome: "Francisco Fonseca",
    papel: "Co-fundador e COO",
    linha: "Engenheiro mecânico, implantou automação em ambiente multinacional.",
    foto: "/assets/founders/francisco.jpg",
  },
  {
    nome: "Marcos Paes",
    papel: "Co-fundador e CTO",
    linha: "Especialista em TI, organiza dados no setor de saúde suplementar.",
    foto: "/assets/founders/marcos.jpg",
  },
] as const;

// Perguntas frequentes: mesmo texto da home anterior (faq-home.tsx), porque
// o Google e as IAs leem este bloco via JSON-LD (FAQPage). Cada resposta
// começa pelo fato, sem rodeio. Na tela ficam fechadas (clique para abrir).
export const PERGUNTAS = [
  {
    p: "O que é a TimeLabs e onde fica?",
    r: "A TimeLabs é uma consultoria de IA e desenvolvimento de software sob encomenda de Belo Horizonte (MG), fundada por Enzo Ferraz, Francisco Fonseca e Marcos Paes. Não temos relação com outras empresas de nome parecido.",
  },
  {
    p: "O que a TimeLabs faz?",
    r: "Mapeamos onde vale automatizar com IA e construímos o sistema que a operação precisa, quando não existe solução pronta que sirva.",
  },
  {
    p: "Como começa um projeto?",
    r: "Com uma conversa de 30 minutos para achar onde a sua equipe perde tempo. Só depois vem a proposta: mapeamos a operação antes de cobrar qualquer coisa.",
  },
  {
    p: "Quanto custa?",
    r: "Projetos sob encomenda dependem do escopo: marque uma conversa de 30 minutos e o valor é definido depois do diagnóstico. Os produtos próprios têm preço fixo: o Grifo, por exemplo, custa R$ 297 por mês no plano Fundador.",
  },
  {
    p: "A TimeLabs atende empresas multinacionais?",
    r: "Um dos fundadores, Francisco Fonseca, implantou sistemas em ambiente multinacional. O método é o mesmo para qualquer porte: diagnóstico antes da proposta.",
  },
  {
    p: "Para quais setores vocês trabalham?",
    r: "Logística, saúde suplementar, pequenas e médias empresas, indústrias e laboratórios, e qualquer operação com tarefas repetitivas. Veja os detalhes de cada um na página de soluções.",
  },
] as const;
