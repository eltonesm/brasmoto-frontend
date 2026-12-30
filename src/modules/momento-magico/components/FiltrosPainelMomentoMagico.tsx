import { useId, useState } from "react";

import { FilterBar, FilterField } from "@/shared/components/filters/FilterBar";
import { NativeSelect } from "@/shared/components/ui/native-select";
import { nomeDoMes } from "@/shared/utils/formatadores";

import { quantidadeAnosNoFiltro } from "../config";
import { useLojasMomentoMagico } from "../hooks/useConsultasMomentoMagico";
import { criarFiltrosIniciais } from "../hooks/useFiltrosMomentoMagico";
import type { FiltrosMomentoMagico } from "../types/momento-magico";

interface FiltrosPainelMomentoMagicoProps {
  filtrosAplicados: FiltrosMomentoMagico;
  aoAplicar: (filtros: FiltrosMomentoMagico) => void;
}

const meses = Array.from({ length: 12 }, (_, indice) => indice + 1);

function listarAnosDoFiltro(): number[] {
  const anoAtual = new Date().getFullYear();
  return Array.from({ length: quantidadeAnosNoFiltro }, (_, indice) => anoAtual - indice);
}

export function FiltrosPainelMomentoMagico({
  filtrosAplicados,
  aoAplicar,
}: FiltrosPainelMomentoMagicoProps) {
  const [selecao, setSelecao] = useState(filtrosAplicados);
  const id = useId();
  const { data: lojas = [] } = useLojasMomentoMagico();
  const [anos] = useState(listarAnosDoFiltro);

  function limpar() {
    const filtrosIniciais = criarFiltrosIniciais();
    setSelecao(filtrosIniciais);
    aoAplicar(filtrosIniciais);
  }

  return (
    <FilterBar
      label="Filtros do Momento Mágico"
      applyLabel="Aplicar filtro"
      variante="cabecalho"
      onApply={() => aoAplicar(selecao)}
      onClear={limpar}
    >
      <FilterField label="Loja" htmlFor={`${id}-loja`}>
        <NativeSelect
          id={`${id}-loja`}
          value={selecao.loja ?? ""}
          onChange={(evento) => setSelecao({ ...selecao, loja: evento.target.value || null })}
        >
          <option value="">Todas as lojas</option>
          {lojas.map((loja) => (
            <option key={loja} value={loja}>
              {loja}
            </option>
          ))}
        </NativeSelect>
      </FilterField>

      <FilterField label="Ano" htmlFor={`${id}-ano`}>
        <NativeSelect
          id={`${id}-ano`}
          value={selecao.ano}
          onChange={(evento) => setSelecao({ ...selecao, ano: Number(evento.target.value) })}
        >
          {anos.map((ano) => (
            <option key={ano} value={ano}>
              {ano}
            </option>
          ))}
        </NativeSelect>
      </FilterField>

      <FilterField label="Mês" htmlFor={`${id}-mes`}>
        <NativeSelect
          id={`${id}-mes`}
          value={selecao.mes ?? ""}
          onChange={(evento) =>
            setSelecao({ ...selecao, mes: evento.target.value ? Number(evento.target.value) : null })
          }
        >
          <option value="">Todos os meses</option>
          {meses.map((mes) => (
            <option key={mes} value={mes}>
              {nomeDoMes(mes)}
            </option>
          ))}
        </NativeSelect>
      </FilterField>
    </FilterBar>
  );
}
