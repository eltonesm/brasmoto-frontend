import { CarFront, CircleCheck, Clock, TriangleAlert } from "lucide-react";

import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { StatCard } from "@/shared/components/dashboard/StatCard";
import { Card } from "@/shared/components/ui/card";
import { formatarNumero } from "@/shared/utils/formatadores";

import { useIndicadoresMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import type { FiltrosMomentoMagico } from "../types/momento-magico";

interface IndicadoresPrincipaisProps {
  filtros: FiltrosMomentoMagico;
}

export function IndicadoresPrincipais({ filtros }: IndicadoresPrincipaisProps) {
  const consulta = useIndicadoresMomentoMagico(filtros);
  const indicadores = consulta.data;

  if (!indicadores) {
    return (
      <Card>
        <EstadoConsulta
          consulta={consulta}
          rotuloCarregamento="Carregando indicadores..."
          tituloErro="Não foi possível carregar os indicadores"
        >
          {null}
        </EstadoConsulta>
      </Card>
    );
  }

  return (
    <section aria-label="Indicadores principais">
      <EstadoConsulta consulta={consulta}>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total de Chassis"
            value={indicadores.total}
            description="Todos os status no período"
            icon={CarFront}
            variant="info"
          />
          <StatCard
            title="Concluídos"
            value={indicadores.concluidos}
            description={`Já realizados anteriormente: ${formatarNumero(indicadores.jaRealizados)}`}
            icon={CircleCheck}
            variant="success"
          />
          <StatCard
            title="Pendentes"
            value={indicadores.pendentes}
            description={`Em processamento: ${formatarNumero(indicadores.emProcessamento)} · Aguardando vendedor: ${formatarNumero(indicadores.aguardandoVendedor)}`}
            icon={Clock}
            variant="warning"
          />
          <StatCard
            title="Com Erro"
            value={indicadores.comErro}
            description="Erro registrado pelo bot"
            icon={TriangleAlert}
            variant="error"
          />
        </div>
      </EstadoConsulta>
    </section>
  );
}
