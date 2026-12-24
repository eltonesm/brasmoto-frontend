import { ChevronDown } from "lucide-react";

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
            <dl className="grid grid-cols-3 divide-x rounded-md border bg-card text-center">
              <ContagemExecucao rotulo="Processados" valor={execucao.quantidadeProcessada} />
              <ContagemExecucao rotulo="Concluídos" valor={execucao.quantidadeConcluida ?? 0} />
              <ContagemExecucao rotulo="Com erro" valor={execucao.quantidadeErro ?? 0} />
            </dl>
          )}

          {(execucao.mensagemResultado || execucao.falhas.length > 0) && (
            <details className="group rounded-md border bg-card px-3 py-2">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-medium text-subtitle [&::-webkit-details-marker]:hidden">
                <span>
                  Detalhes técnicos
                  {execucao.falhas.length > 0 &&
                    ` · ${formatarNumero(execucao.falhas.length)} ${
                      execucao.falhas.length === 1 ? "falha de comunicação" : "falhas de comunicação"
                    }`}
                </span>
                <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>

              <div className="mt-2 space-y-2 text-xs">
                {execucao.mensagemResultado && (
                  <p className="break-words text-subtitle">{execucao.mensagemResultado}</p>
                )}

                {execucao.falhas.length > 0 && (
                  <ul className="space-y-1">
                    {execucao.falhas.map((falha) => (
                      <li key={`${falha.numeroTentativa}-${falha.dataOcorrencia}`} className="break-words text-subtitle">
                        Tentativa {formatarNumero(falha.numeroTentativa)} · {formatarDataHora(falha.dataOcorrencia)} ·{" "}
                        {falha.mensagem}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </details>
          )}
        </>
      )}
    </div>
  );
}

interface ContagemExecucaoProps {
  rotulo: string;
  valor: number;
}

function ContagemExecucao({ rotulo, valor }: ContagemExecucaoProps) {
  return (
    <div className="min-w-0 px-2 py-1.5">
      <dt className="text-xs text-subtitle">{rotulo}</dt>
      <dd className="font-semibold text-value">{formatarNumero(valor)}</dd>
    </div>
  );
}
