import { nomeDoMes } from "@/shared/utils/formatadores";

import type { AtividadeBot, FiltrosMomentoMagico } from "../types/momento-magico";

export const rotuloSemLoja = "Sem loja";

export function rotuloLoja(loja: string | null): string {
  return loja ?? rotuloSemLoja;
}

export function descreverPeriodo({ ano, mes }: Pick<FiltrosMomentoMagico, "ano" | "mes">): string {
  return mes === null ? `Ano de ${ano}` : `${nomeDoMes(mes)} de ${ano}`;
}

export const apresentacaoAtividadeBot: Record<AtividadeBot, string> = {
  AGUARDANDO: "Aguardando",
  TRABALHANDO: "Bot trabalhando",
};
