import { CalendarDays } from "lucide-react";

import { GraficoColunas } from "@/shared/components/charts/GraficoColunas";
import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { ChartCard } from "@/shared/components/dashboard/ChartCard";
import { nomeDoMes } from "@/shared/utils/formatadores";

import { useIndicadoresPorMes } from "../hooks/useConsultasMomentoMagico";
import type { FiltrosMomentoMagico } from "../types/momento-magico";

interface GraficoChassisPorMesProps {
  filtros: FiltrosMomentoMagico;
}

const meses = Array.from({ length: 12 }, (_, indice) => indice + 1);

export function GraficoChassisPorMes({ filtros }: GraficoChassisPorMesProps) {
  const consulta = useIndicadoresPorMes(filtros.loja, filtros.ano);
  const concluidosPorMes = new Map(
    (consulta.data ?? []).map((indicadores) => [indicadores.mes, indicadores.concluidos]),
  );
  const itens = meses.map((mes) => ({
    chave: String(mes),
    rotulo: nomeDoMes(mes, "curto"),
    rotuloCompleto: nomeDoMes(mes),
    valor: concluidosPorMes.get(mes) ?? 0,
  }));
  const abrangencia = `${filtros.ano} · ${filtros.loja ?? "Todas as lojas"}`;

  return (
    <ChartCard
      title="Chassis por Mês — Geral"
      description={`Concluídos por data de movimentação · ${abrangencia}`}
      icon={CalendarDays}
    >
      <EstadoConsulta
        consulta={consulta}
        vazio={false}
        rotuloCarregamento="Carregando meses..."
        tituloErro="Não foi possível carregar os chassis por mês"
      >
        <GraficoColunas itens={itens} descricao={`Chassis concluídos por mês em ${abrangencia}`} />
      </EstadoConsulta>
    </ChartCard>
  );
}
