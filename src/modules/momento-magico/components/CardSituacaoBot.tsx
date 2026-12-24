import { useId } from "react";
import { Bot } from "lucide-react";

import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { SectionHeader } from "@/shared/components/common/SectionHeader";
import { StatusBadge } from "@/shared/components/common/StatusBadge";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { formatarDuracao, formatarNumero } from "@/shared/utils/formatadores";
import { cn } from "@/shared/utils/utils";

import { useSituacaoBotMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import {
  apresentacaoSituacaoBot,
  descricaoSituacaoBot,
  situacaoExibidaDoBot,
  tituloSituacaoBot,
} from "../utils/rotulos";
import { MascoteBot } from "./MascoteBot";
import { ResumoUltimaExecucao } from "./ResumoUltimaExecucao";

interface CardSituacaoBotProps {
  className?: string;
}

export function CardSituacaoBot({ className }: CardSituacaoBotProps) {
  const consulta = useSituacaoBotMomentoMagico();
  const situacao = consulta.data;
  const tituloId = useId();
  const situacaoExibida = situacao ? situacaoExibidaDoBot(situacao) : null;
  const apresentacao = situacaoExibida
    ? (apresentacaoSituacaoBot[situacaoExibida] ?? { rotulo: situacaoExibida, variante: "neutral" as const })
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
          {situacao && situacaoExibida && apresentacao && (
            <div className="space-y-4">
              <div
                className="flex flex-col items-center gap-3 rounded-md border bg-muted/40 p-3 text-center sm:flex-row sm:text-left"
                aria-live="polite"
              >
                <MascoteBot situacao={situacaoExibida} />
                <div className="min-w-0 space-y-2">
                  <StatusBadge variant={apresentacao.variante}>{apresentacao.rotulo}</StatusBadge>
                  <p className="text-base font-semibold text-value">{tituloSituacaoBot[situacaoExibida]}</p>
                  <p className="text-sm text-subtitle">{descricaoSituacaoBot[situacaoExibida]}</p>
                </div>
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
