import { useId } from "react";
import { Bot } from "lucide-react";

import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { SectionHeader } from "@/shared/components/common/SectionHeader";
import { StatusBadge } from "@/shared/components/common/StatusBadge";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { formatarDuracao, formatarNumero } from "@/shared/utils/formatadores";
import { cn } from "@/shared/utils/utils";

import { useSituacaoBotMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import { apresentacaoSituacaoBot } from "../utils/rotulos";
import { ResumoUltimaExecucao } from "./ResumoUltimaExecucao";

interface CardSituacaoBotProps {
  className?: string;
}

export function CardSituacaoBot({ className }: CardSituacaoBotProps) {
  const consulta = useSituacaoBotMomentoMagico();
  const situacao = consulta.data;
  const tituloId = useId();
  const apresentacao = situacao
    ? (apresentacaoSituacaoBot[situacao.situacao] ?? { rotulo: situacao.situacao, variante: "neutral" as const })
    : null;

  return (
    <Card role="region" aria-labelledby={tituloId} className={cn("flex min-w-0 flex-col", className)}>
      <CardHeader>
        <SectionHeader
          titleId={tituloId}
          title="Bot Momento Mágico"
          description="Independente dos filtros"
          icon={Bot}
        />
      </CardHeader>

      <CardContent className="flex-1">
        <EstadoConsulta
          consulta={consulta}
          rotuloCarregamento="Carregando situação do bot..."
          tituloErro="Não foi possível carregar a situação do bot"
        >
          {situacao && apresentacao && (
            <div className="space-y-4">
              <div className="space-y-2">
                <StatusBadge variant={apresentacao.variante}>{apresentacao.rotulo}</StatusBadge>
                <p className="text-sm text-subtitle">{situacao.motivoSituacao}</p>
              </div>

              <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
                <ItemSituacao rotulo="Endereço do bot" valor={situacao.urlConfigurada ? "Configurado" : "Não configurado"} />
                <ItemSituacao rotulo="Execução em andamento" valor={situacao.execucaoAtiva ? "Sim" : "Não"} />
                <ItemSituacao rotulo="Agendamento automático" valor={situacao.agendadorHabilitado ? "Ativado" : "Desativado"} />
                <ItemSituacao rotulo="Intervalo do agendamento" valor={formatarDuracao(situacao.intervaloAgendador)} />
                <ItemSituacao rotulo="Chassis por lote" valor={formatarNumero(situacao.quantidadeMaximaChassis)} />
              </dl>

              <ResumoUltimaExecucao execucao={situacao.ultimaExecucao} />
            </div>
          )}
        </EstadoConsulta>
      </CardContent>
    </Card>
  );
}

interface ItemSituacaoProps {
  rotulo: string;
  valor: string;
}

function ItemSituacao({ rotulo, valor }: ItemSituacaoProps) {
  return (
    <div className="min-w-0">
      <dt className="text-xs text-subtitle">{rotulo}</dt>
      <dd className="font-semibold text-value">{valor}</dd>
    </div>
  );
}
