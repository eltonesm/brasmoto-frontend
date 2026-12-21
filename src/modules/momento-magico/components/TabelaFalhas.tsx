import { useId, useState } from "react";
import { CircleCheck, TriangleAlert } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { SectionHeader } from "@/shared/components/common/SectionHeader";
import { DataTable, type DataTableColumn } from "@/shared/components/tables/DataTable";
import { Paginacao } from "@/shared/components/tables/Paginacao";
import { Card, CardHeader } from "@/shared/components/ui/card";
import { formatarData, formatarDataHora } from "@/shared/utils/formatadores";
import { cn } from "@/shared/utils/utils";

import { useFalhasMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import type { FalhaMomentoMagico, FiltrosMomentoMagico } from "../types/momento-magico";
import { descreverPeriodo, rotuloLoja } from "../utils/rotulos";

const colunas: DataTableColumn<FalhaMomentoMagico>[] = [
  {
    id: "loja",
    header: "Loja",
    cell: (falha) => rotuloLoja(falha.loja),
    className: "font-semibold whitespace-nowrap",
  },
  {
    id: "dataMovimentacao",
    header: "Data Movimentação",
    cell: (falha) => formatarData(falha.dataMovimentacao),
    className: "whitespace-nowrap tabular-nums",
  },
  {
    id: "chassi",
    header: "Chassi",
    accessor: "chassi",
    className: "font-mono whitespace-nowrap",
  },
  {
    id: "mensagemErro",
    header: "Motivo do Erro",
    cell: (falha) => falha.mensagemErro ?? "—",
    className: "min-w-64 break-words",
  },
  {
    id: "dataRegistroErro",
    header: "Registro do Erro",
    cell: (falha) => formatarDataHora(falha.dataRegistroErro),
    hideBelow: "lg",
    className: "whitespace-nowrap tabular-nums text-subtitle",
  },
];

interface TabelaFalhasProps {
  filtros: FiltrosMomentoMagico;
}

export function TabelaFalhas({ filtros }: TabelaFalhasProps) {
  const [pagina, setPagina] = useState(0);
  const consulta = useFalhasMomentoMagico(filtros, pagina);
  const tituloId = useId();
  const resultado = consulta.data;

  return (
    <Card role="region" aria-labelledby={tituloId} className="min-w-0 overflow-hidden">
      <CardHeader>
        <SectionHeader
          titleId={tituloId}
          title="Chassis com Falha"
          description={`${descreverPeriodo(filtros)} · ${filtros.loja ?? "Todas as lojas"} · do erro mais recente para o mais antigo`}
          icon={TriangleAlert}
        />
      </CardHeader>

      <EstadoConsulta
        consulta={consulta}
        rotuloCarregamento="Carregando falhas..."
        tituloErro="Não foi possível carregar as falhas"
      >
        {resultado && (
          <div
            aria-busy={consulta.isPlaceholderData}
            className={cn("transition-opacity", consulta.isPlaceholderData && "opacity-60")}
          >
            {resultado.content.length === 0 ? (
              <EmptyState
                icon={CircleCheck}
                title="Nenhuma falha no período"
                description="Não há chassis com erro registrado para os filtros aplicados."
              />
            ) : (
              <DataTable
                columns={colunas}
                data={resultado.content}
                getRowKey={(falha) => falha.veiculoId}
                caption="Chassis com falha no Momento Mágico"
              />
            )}
            {resultado.content.length > 0 && (
              <Paginacao
                pagina={resultado.page}
                aoMudarPagina={setPagina}
                desabilitada={consulta.isFetching}
              />
            )}
          </div>
        )}
      </EstadoConsulta>
    </Card>
  );
}
