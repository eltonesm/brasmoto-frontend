import { useEffect, useRef, useState } from "react";
import { keepPreviousData, useQuery, useQueryClient } from "@tanstack/react-query";

import { intervaloAtualizacaoAtividadeBot, tamanhoPaginaFalhas } from "../config";
import {
  buscarFalhas,
  buscarIndicadores,
  buscarIndicadoresPorLoja,
  buscarIndicadoresPorMes,
  buscarLojas,
  buscarUltimasDatasExecucao,
} from "../services/momentoMagicoService";
import type { AtividadeBot, FiltrosMomentoMagico } from "../types/momento-magico";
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

export function useLojasMomentoMagico() {
  return useQuery({
    queryKey: chavesMomentoMagico.lojas,
    queryFn: ({ signal }) => buscarLojas(signal),
  });
}

export function useUltimasDatasExecucao() {
  return useQuery({
    queryKey: chavesMomentoMagico.ultimasDatasExecucao,
    queryFn: ({ signal }) => buscarUltimasDatasExecucao(signal),
    refetchInterval: intervaloAtualizacaoAtividadeBot,
    refetchIntervalInBackground: true,
  });
}

export function useFalhasMomentoMagico(filtros: FiltrosMomentoMagico, pagina: number) {
  return useQuery({
    queryKey: chavesMomentoMagico.falhas(filtros, pagina),
    queryFn: ({ signal }) => buscarFalhas(filtros, pagina, tamanhoPaginaFalhas, signal),
    placeholderData: keepPreviousData,
  });
}

export function useAtividadeBotMomentoMagico() {
  const queryClient = useQueryClient();
  const [filtros] = useState(() => ({ loja: null, ano: new Date().getFullYear(), mes: null }));
  const consulta = useQuery({
    queryKey: chavesMomentoMagico.atividadeBot,
    queryFn: ({ signal }) => buscarIndicadores(filtros, signal),
    refetchInterval: intervaloAtualizacaoAtividadeBot,
    refetchIntervalInBackground: true,
  });
  const marcaDosIndicadores = consulta.data ? JSON.stringify(consulta.data) : undefined;
  const marcaAnterior = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (marcaDosIndicadores === undefined || marcaAnterior.current === marcaDosIndicadores) {
      return;
    }
    const jaCarregado = marcaAnterior.current !== undefined;
    marcaAnterior.current = marcaDosIndicadores;
    if (!jaCarregado) {
      return;
    }
    void queryClient.invalidateQueries({
      queryKey: chavesMomentoMagico.todas,
      predicate: (query) => query.queryKey[1] !== chavesMomentoMagico.atividadeBot[1],
    });
  }, [marcaDosIndicadores, queryClient]);

  const atividade: AtividadeBot | undefined =
    consulta.data && (consulta.data.emProcessamento > 0 ? "TRABALHANDO" : "AGUARDANDO");

  return { ...consulta, atividade };
}
