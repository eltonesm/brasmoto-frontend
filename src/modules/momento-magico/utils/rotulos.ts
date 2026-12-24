import type { StatusVariant } from "@/shared/components/common/StatusBadge";
import { nomeDoMes } from "@/shared/utils/formatadores";

import type {
  FiltrosMomentoMagico,
  SituacaoBotMomentoMagico,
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
  OCUPADO: { rotulo: "Processando", variante: "success" },
  INDISPONIVEL: { rotulo: "Indisponível", variante: "error" },
};

export function situacaoExibidaDoBot({ situacao, execucaoAtiva }: SituacaoBotMomentoMagico): SituacaoOperacionalBot {
  return execucaoAtiva ? "OCUPADO" : situacao;
}

export const tituloSituacaoBot: Record<SituacaoOperacionalBot, string> = {
  NAO_CONFIGURADO: "Bot não configurado",
  INDETERMINADA: "Situação do bot indeterminada",
  DISPONIVEL: "Pronto para trabalhar",
  OCUPADO: "Bot trabalhando",
  INDISPONIVEL: "Bot indisponível",
};

export const descricaoSituacaoBot: Record<SituacaoOperacionalBot, string> = {
  NAO_CONFIGURADO: "O bot ainda não foi configurado. Fale com o responsável pelo sistema.",
  INDETERMINADA: "Não conseguimos confirmar a situação do bot agora. Tente novamente em instantes.",
  DISPONIVEL: "Tudo certo! O bot está pronto para começar o próximo lote de chassis.",
  OCUPADO: "O bot está realizando os treinamentos do lote atual. Os resultados aparecem aqui assim que ele terminar.",
  INDISPONIVEL: "O bot está fora do ar no momento. Assim que ele voltar, os lotes seguem normalmente.",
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
