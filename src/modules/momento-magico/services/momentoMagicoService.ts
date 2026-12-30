import { http } from "@/shared/lib/http";
import type { Page } from "@/shared/types/api";

import type {
  FalhaMomentoMagico,
  FiltrosMomentoMagico,
  IndicadoresLojaMomentoMagico,
  IndicadoresMesMomentoMagico,
  IndicadoresMomentoMagico,
  UltimasDatasExecucao,
} from "../types/momento-magico";

function parametrosDoFiltro({ loja, ano, mes }: FiltrosMomentoMagico) {
  return { loja: loja ?? undefined, ano, mes: mes ?? undefined };
}

export async function buscarIndicadores(filtros: FiltrosMomentoMagico, signal?: AbortSignal) {
  const { data } = await http.get<IndicadoresMomentoMagico>("/momento-magico/indicadores", {
    params: parametrosDoFiltro(filtros),
    signal,
  });
  return data;
}

export async function buscarIndicadoresPorLoja(ano: number, mes: number | null, signal?: AbortSignal) {
  const { data } = await http.get<IndicadoresLojaMomentoMagico[]>(
    "/momento-magico/indicadores/por-loja",
    { params: { ano, mes: mes ?? undefined }, signal },
  );
  return data;
}

export async function buscarIndicadoresPorMes(loja: string | null, ano: number, signal?: AbortSignal) {
  const { data } = await http.get<IndicadoresMesMomentoMagico[]>(
    "/momento-magico/indicadores/por-mes",
    { params: { loja: loja ?? undefined, ano }, signal },
  );
  return data;
}

export async function buscarLojas(signal?: AbortSignal) {
  const { data } = await http.get<string[]>("/momento-magico/lojas", { signal });
  return data;
}

export async function buscarUltimasDatasExecucao(signal?: AbortSignal) {
  const { data } = await http.get<UltimasDatasExecucao>("/momento-magico/execucoes/ultimas-datas", { signal });
  return data;
}

export async function buscarFalhas(
  filtros: FiltrosMomentoMagico,
  pagina: number,
  tamanho: number,
  signal?: AbortSignal,
) {
  const { data } = await http.get<Page<FalhaMomentoMagico>>("/momento-magico/falhas", {
    params: { ...parametrosDoFiltro(filtros), page: pagina, size: tamanho },
    signal,
  });
  return data;
}
