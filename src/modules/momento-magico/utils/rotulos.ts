import type { StatusVariant } from "@/shared/components/common/StatusBadge";
import { nomeDoMes } from "@/shared/utils/formatadores";

import type {
  FiltrosMomentoMagico,
  SituacaoOperacionalBot,
  StatusExecucaoBot,
} from "../types/momento-magico";

export const rotuloSemLoja = "Sem loja";

export function rotuloLoja(loja: string | null): string {
  return loja ?? rotuloSemLoja;
}

export function descreverPeriodo({ ano, mes }: Pick<FiltrosMomentoMagico, "ano" | "mes">): string {
  return mes === null ? `Ano de ${ano}` : `${nomeDoMes(mes)} de ${ano}`;
}

export const apresentacaoSituacaoBot: Record<
  SituacaoOperacionalBot,
  { rotulo: string; variante: StatusVariant }
> = {
  NAO_CONFIGURADO: { rotulo: "Não configurado", variante: "warning" },
  INDETERMINADA: { rotulo: "Situação indeterminada", variante: "neutral" },
  DISPONIVEL: { rotulo: "Disponível", variante: "success" },
  OCUPADO: { rotulo: "Processando", variante: "info" },
  INDISPONIVEL: { rotulo: "Indisponível", variante: "error" },
};

export const apresentacaoStatusExecucao: Record<
  StatusExecucaoBot,
  { rotulo: string; variante: StatusVariant }
> = {
  SOLICITADO: { rotulo: "Solicitada", variante: "info" },
  EM_PROCESSAMENTO: { rotulo: "Em processamento", variante: "warning" },
  CONCLUIDO: { rotulo: "Concluída", variante: "success" },
  ERRO: { rotulo: "Com erro", variante: "error" },
};
