export interface FiltrosMomentoMagico {
  loja: string | null;
  ano: number;
  mes: number | null;
}

export interface IndicadoresMomentoMagico {
  total: number;
  concluidos: number;
  pendentes: number;
  emProcessamento: number;
  comErro: number;
}

export interface IndicadoresLojaMomentoMagico extends IndicadoresMomentoMagico {
  loja: string | null;
}

export interface IndicadoresMesMomentoMagico extends IndicadoresMomentoMagico {
  mes: number;
}

export interface FalhaMomentoMagico {
  chassiId: string;
  loja: string | null;
  dataMovimentacao: string | null;
  chassi: string;
  mensagemErro: string | null;
  dataRegistroErro: string;
}

export interface UltimasDatasExecucao {
  ultimoEnvio: string | null;
  ultimoAceite: string | null;
  ultimaFinalizacao: string | null;
}

export type AtividadeBot = "AGUARDANDO" | "TRABALHANDO";
