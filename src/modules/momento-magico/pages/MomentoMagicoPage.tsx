import { AcoesDoCabecalho } from "@/shared/components/layout/AcoesDoCabecalho";

import { CardSituacaoBot } from "../components/CardSituacaoBot";
import { FiltrosPainelMomentoMagico } from "../components/FiltrosPainelMomentoMagico";
import { GraficoChassisPorMes } from "../components/GraficoChassisPorMes";
import { GraficoProcessamentoPorLoja } from "../components/GraficoProcessamentoPorLoja";
import { IndicadoresPrincipais } from "../components/IndicadoresPrincipais";
import { TabelaFalhas } from "../components/TabelaFalhas";
import { useFiltrosMomentoMagico } from "../hooks/useFiltrosMomentoMagico";

export function MomentoMagicoPage() {
  const { filtrosAplicados, aplicarFiltros } = useFiltrosMomentoMagico();
  const chaveFiltros = `${filtrosAplicados.loja ?? ""}-${filtrosAplicados.ano}-${filtrosAplicados.mes ?? ""}`;

  return (
    <div className="flex min-w-0 flex-col gap-4">
      <AcoesDoCabecalho>
        <FiltrosPainelMomentoMagico filtrosAplicados={filtrosAplicados} aoAplicar={aplicarFiltros} />
      </AcoesDoCabecalho>

      <IndicadoresPrincipais filtros={filtrosAplicados} />

      <div className="grid min-w-0 gap-4 lg:grid-cols-2 xl:grid-cols-3">
        <GraficoProcessamentoPorLoja filtros={filtrosAplicados} />
        <GraficoChassisPorMes filtros={filtrosAplicados} />
        <CardSituacaoBot className="lg:col-span-2 xl:col-span-1" />
      </div>

      <TabelaFalhas key={chaveFiltros} filtros={filtrosAplicados} />
    </div>
  );
}
