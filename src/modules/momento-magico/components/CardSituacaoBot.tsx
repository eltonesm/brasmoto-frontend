import { useId } from "react";
import { Bot } from "lucide-react";

import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { SectionHeader } from "@/shared/components/common/SectionHeader";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/utils";

import { useAtividadeBotMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import { apresentacaoAtividadeBot } from "../utils/rotulos";
import { DatasExecucaoBot } from "./DatasExecucaoBot";
import { MascoteBot } from "./MascoteBot";

interface CardSituacaoBotProps {
  className?: string;
}

export function CardSituacaoBot({ className }: CardSituacaoBotProps) {
  const consulta = useAtividadeBotMomentoMagico();
  const tituloId = useId();
  const atividade = consulta.atividade;

  return (
    <Card role="region" aria-labelledby={tituloId} className={cn("flex min-w-0 flex-col", className)}>
      <CardHeader>
        <SectionHeader titleId={tituloId} title="Bot Momento Mágico" icon={Bot} />
      </CardHeader>

      <CardContent className="flex flex-1 flex-col justify-center gap-4">
        <EstadoConsulta
          consulta={consulta}
          rotuloCarregamento="Carregando situação do bot..."
          tituloErro="Não foi possível carregar a situação do bot"
        >
          {atividade && (
            <div className="flex flex-col items-center gap-3 text-center" aria-live="polite">
              <MascoteBot atividade={atividade} />
              <p className="text-base font-semibold text-value">{apresentacaoAtividadeBot[atividade]}</p>
            </div>
          )}
        </EstadoConsulta>

        <DatasExecucaoBot />
      </CardContent>
    </Card>
  );
}
