import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { intervaloAtualizacaoSituacaoBot, tamanhoPaginaFalhas } from "../config";
import {
  buscarFalhas,
  buscarIndicadores,
  buscarIndicadoresPorLoja,
  buscarIndicadoresPorMes,
  buscarSituacaoBot,
} from "../services/momentoMagicoService";
import type { FiltrosMomentoMagico } from "../types/momento-magico";
import { chavesMomentoMagico } from "./chavesMomentoMagico";

export function useIndicadoresMomentoMagico(filtros: FiltrosMomentoMagico) {
  return useQuery({
    queryKey: chavesMomentoMagico.indicadores(filtros),
    queryFn: ({ signal }) => buscarIndicadores(filtros, signal),
  });
}

export function useIndicadoresPorLoja(ano: number, mes: number | null) {
  return useQuery({
    queryKey: chavesMomentoMagico.indicadoresPorLoja(ano, mes),
    queryFn: ({ signal }) => buscarIndicadoresPorLoja(ano, mes, signal),
  });
}

export function useIndicadoresPorMes(loja: string | null, ano: number) {
  return useQuery({
    queryKey: chavesMomentoMagico.indicadoresPorMes(loja, ano),
    queryFn: ({ signal }) => buscarIndicadoresPorMes(loja, ano, signal),
  });
}

export function useFalhasMomentoMagico(filtros: FiltrosMomentoMagico, pagina: number) {
  return useQuery({
    queryKey: chavesMomentoMagico.falhas(filtros, pagina),
    queryFn: ({ signal }) => buscarFalhas(filtros, pagina, tamanhoPaginaFalhas, signal),
    placeholderData: keepPreviousData,
  });
}

export function useSituacaoBotMomentoMagico() {
  return useQuery({
    queryKey: chavesMomentoMagico.situacaoBot,
    queryFn: ({ signal }) => buscarSituacaoBot(signal),
    refetchInterval: intervaloAtualizacaoSituacaoBot,
  });
}
