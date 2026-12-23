import { CardSituacaoBot } from "../components/CardSituacaoBot";
import { FiltrosPainelMomentoMagico } from "../components/FiltrosPainelMomentoMagico";
import { GraficoChassisPorMes } from "../components/GraficoChassisPorMes";
import { GraficoProcessamentoPorLoja } from "../components/GraficoProcessamentoPorLoja";
import { IndicadoresPrincipais } from "../components/IndicadoresPrincipais";
import { LinkRelatorioPowerBi } from "../components/LinkRelatorioPowerBi";
import { TabelaFalhas } from "../components/TabelaFalhas";
import { useFiltrosMomentoMagico } from "../hooks/useFiltrosMomentoMagico";

export function MomentoMagicoPage() {
  const { filtrosAplicados, aplicarFiltros } = useFiltrosMomentoMagico();
  const chaveFiltros = `${filtrosAplicados.loja ?? ""}-${filtrosAplicados.ano}-${filtrosAplicados.mes ?? ""}`;

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <LinkRelatorioPowerBi />

      <FiltrosPainelMomentoMagico filtrosAplicados={filtrosAplicados} aoAplicar={aplicarFiltros} />

      <IndicadoresPrincipais filtros={filtrosAplicados} />

      <div className="grid min-w-0 gap-6 lg:grid-cols-2 xl:grid-cols-3">
        <GraficoProcessamentoPorLoja filtros={filtrosAplicados} />
        <GraficoChassisPorMes filtros={filtrosAplicados} />
        <CardSituacaoBot className="lg:col-span-2 xl:col-span-1" />
      </div>

      <TabelaFalhas key={chaveFiltros} filtros={filtrosAplicados} />
    </div>
  );
}
