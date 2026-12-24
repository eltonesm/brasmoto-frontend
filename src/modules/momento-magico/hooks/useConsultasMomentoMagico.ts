import { useEffect, useRef } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";

import { intervaloAtualizacaoSituacaoBot, tamanhoPaginaFalhas } from "../config";
import {
  buscarFalhas,
  buscarIndicadores,
  buscarIndicadoresPorLoja,
  buscarIndicadoresPorMes,
  buscarSituacaoBot,
} from "../services/momentoMagicoService";
import type { FiltrosMomentoMagico, SituacaoBotMomentoMagico } from "../types/momento-magico";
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
  const queryClient = useQueryClient();
  const consulta = useQuery({
    queryKey: chavesMomentoMagico.situacaoBot,
    queryFn: ({ signal }) => buscarSituacaoBot(signal),
    refetchInterval: intervaloAtualizacaoSituacaoBot,
    refetchIntervalInBackground: true,
  });
  const marcaUltimaExecucao = marcarUltimaExecucao(consulta.data);
  const marcaAnterior = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    if (marcaUltimaExecucao === undefined || marcaAnterior.current === marcaUltimaExecucao) {
      return;
    }
    const jaCarregado = marcaAnterior.current !== undefined;
    marcaAnterior.current = marcaUltimaExecucao;
    if (!jaCarregado) {
      return;
    }
    void queryClient.invalidateQueries({
      queryKey: chavesMomentoMagico.todas,
      predicate: (query) => query.queryKey[1] !== chavesMomentoMagico.situacaoBot[1],
    });
  }, [marcaUltimaExecucao, queryClient]);

  return consulta;
}

function marcarUltimaExecucao(situacao: SituacaoBotMomentoMagico | undefined): string | null | undefined {
  if (situacao === undefined) {
    return undefined;
  }
  const execucao = situacao.ultimaExecucao;
  return execucao ? `${execucao.id}-${execucao.status}-${execucao.dataFinalizacao ?? ""}` : null;
}
