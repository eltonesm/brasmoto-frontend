import { Store } from "lucide-react";

import { GraficoBarrasHorizontais } from "@/shared/components/charts/GraficoBarrasHorizontais";
import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { ChartCard } from "@/shared/components/dashboard/ChartCard";

import { useIndicadoresPorLoja } from "../hooks/useConsultasMomentoMagico";
import type { FiltrosMomentoMagico } from "../types/momento-magico";
import { descreverPeriodo, rotuloLoja } from "../utils/rotulos";

interface GraficoProcessamentoPorLojaProps {
  filtros: FiltrosMomentoMagico;
}

export function GraficoProcessamentoPorLoja({ filtros }: GraficoProcessamentoPorLojaProps) {
  const consulta = useIndicadoresPorLoja(filtros.ano, filtros.mes);
  const itens = (consulta.data ?? []).map(({ loja, concluidos }) => ({
    chave: rotuloLoja(loja),
    rotulo: rotuloLoja(loja),
    valor: concluidos,
  }));
  const periodo = descreverPeriodo(filtros);

  return (
    <ChartCard
      title="Processamento de Chassis por Loja"
      description={`Concluídos · ${periodo}`}
      icon={Store}
    >
      <EstadoConsulta
        consulta={consulta}
        vazio={itens.length === 0}
        rotuloCarregamento="Carregando lojas..."
        tituloErro="Não foi possível carregar o processamento por loja"
      >
        <GraficoBarrasHorizontais itens={itens} descricao={`Chassis concluídos por loja, ${periodo}`} />
      </EstadoConsulta>
    </ChartCard>
  );
}
