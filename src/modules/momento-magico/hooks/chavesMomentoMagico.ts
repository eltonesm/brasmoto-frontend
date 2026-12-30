import type { FiltrosMomentoMagico } from "../types/momento-magico";

const raiz = "momento-magico";

export const chavesMomentoMagico = {
  todas: [raiz] as const,
  indicadores: (filtros: FiltrosMomentoMagico) => [raiz, "indicadores", filtros] as const,
  indicadoresPorLoja: (ano: number, mes: number | null) =>
    [raiz, "indicadores-por-loja", { ano, mes }] as const,
  indicadoresPorMes: (loja: string | null, ano: number) =>
    [raiz, "indicadores-por-mes", { loja, ano }] as const,
  falhas: (filtros: FiltrosMomentoMagico, pagina: number) =>
    [raiz, "falhas", filtros, pagina] as const,
  lojas: [raiz, "lojas"] as const,
  ultimasDatasExecucao: [raiz, "ultimas-datas-execucao"] as const,
  atividadeBot: [raiz, "atividade-bot"] as const,
};
