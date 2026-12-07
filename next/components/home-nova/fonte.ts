import { Bricolage_Grotesque } from "next/font/google";

// Fonte da home nova (versão B). Num módulo só para a home oficial e o
// protótipo /labs/home-b carregarem a mesma instância.
export const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
  variable: "--hn-bricolage",
});
