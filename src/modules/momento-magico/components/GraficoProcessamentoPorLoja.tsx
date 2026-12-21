import { Store } from "lucide-react";

import { GraficoBarrasHorizontais } from "@/shared/components/charts/GraficoBarrasHorizontais";
import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { ChartCard } from "@/shared/components/dashboard/ChartCard";

import { lojasMomentoMagico } from "../config";
import { useIndicadoresPorLoja } from "../hooks/useConsultasMomentoMagico";
import type { FiltrosMomentoMagico } from "../types/momento-magico";
import { descreverPeriodo } from "../utils/rotulos";

interface GraficoProcessamentoPorLojaProps {
  filtros: FiltrosMomentoMagico;
}

export function GraficoProcessamentoPorLoja({ filtros }: GraficoProcessamentoPorLojaProps) {
  const consulta = useIndicadoresPorLoja(filtros.ano, filtros.mes);
  const indicadoresPorLoja = new Map(
    (consulta.data ?? []).map((indicadores) => [indicadores.loja, indicadores]),
  );
  const itens = lojasMomentoMagico.map((loja) => {
    const indicadores = indicadoresPorLoja.get(loja);
    return {
      chave: loja,
      rotulo: loja,
      valor: indicadores?.concluidos ?? 0,
    };
  });
  const periodo = descreverPeriodo(filtros);

  return (
    <ChartCard
      title="Processamento de Chassis por Loja"
      description={`Concluídos · ${periodo}`}
      icon={Store}
    >
      <EstadoConsulta
        consulta={consulta}
        vazio={false}
        rotuloCarregamento="Carregando lojas..."
        tituloErro="Não foi possível carregar o processamento por loja"
      >
        <GraficoBarrasHorizontais itens={itens} descricao={`Chassis concluídos por loja, ${periodo}`} />
      </EstadoConsulta>
    </ChartCard>
  );
}
