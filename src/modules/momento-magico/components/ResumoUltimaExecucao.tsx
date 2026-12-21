import { StatusBadge } from "@/shared/components/common/StatusBadge";
import { formatarDataHora, formatarNumero } from "@/shared/utils/formatadores";

import type { ExecucaoBot } from "../types/momento-magico";
import { apresentacaoStatusExecucao } from "../utils/rotulos";

interface ResumoUltimaExecucaoProps {
  execucao: ExecucaoBot | null;
}

export function ResumoUltimaExecucao({ execucao }: ResumoUltimaExecucaoProps) {
  return (
    <div className="space-y-2 rounded-md border bg-muted/40 p-3 text-sm">
      <p className="text-xs font-semibold tracking-wide text-subtitle uppercase">Última execução</p>

      {execucao === null ? (
        <p className="text-subtitle">Nenhuma execução registrada.</p>
      ) : (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge variant={apresentacaoStatusExecucao[execucao.status]?.variante ?? "neutral"}>
              {apresentacaoStatusExecucao[execucao.status]?.rotulo ?? execucao.status}
            </StatusBadge>
            <span className="text-subtitle">Solicitada em {formatarDataHora(execucao.dataSolicitacao)}</span>
          </div>

          {execucao.dataFinalizacao && (
            <p className="text-subtitle">Finalizada em {formatarDataHora(execucao.dataFinalizacao)}</p>
          )}

          {execucao.quantidadeProcessada !== null && (
            <p className="text-foreground">
              {formatarNumero(execucao.quantidadeProcessada)} processados ·{" "}
              {formatarNumero(execucao.quantidadeConcluida ?? 0)} concluídos ·{" "}
              {formatarNumero(execucao.quantidadeErro ?? 0)} com erro
            </p>
          )}

          {execucao.mensagemResultado && (
            <p className="break-words text-subtitle">{execucao.mensagemResultado}</p>
          )}

          {execucao.falhas.length > 0 && (
            <p className="text-subtitle">
              {formatarNumero(execucao.falhas.length)}{" "}
              {execucao.falhas.length === 1 ? "falha de comunicação" : "falhas de comunicação"} nesta execução
            </p>
          )}
        </>
      )}
    </div>
  );
}
