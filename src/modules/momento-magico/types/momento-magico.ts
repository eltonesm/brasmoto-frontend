export interface FiltrosMomentoMagico {
  loja: string | null;
  ano: number;
  mes: number | null;
}

export interface IndicadoresMomentoMagico {
  total: number;
  concluidos: number;
  jaRealizados: number;
  aguardandoVendedor: number;
  pendentes: number;
  emProcessamento: number;
  comErro: number;
}

export interface IndicadoresLojaMomentoMagico extends IndicadoresMomentoMagico {
  loja: string | null;
}

export interface IndicadoresMesMomentoMagico extends IndicadoresMomentoMagico {
  ano: number;
  mes: number;
}

export interface FalhaMomentoMagico {
  veiculoId: string;
  loja: string | null;
  dataMovimentacao: string | null;
  chassi: string;
  mensagemErro: string | null;
  dataRegistroErro: string;
}

export type StatusExecucaoBot = "SOLICITADO" | "EM_PROCESSAMENTO" | "CONCLUIDO" | "ERRO";

export type SituacaoOperacionalBot =
  | "NAO_CONFIGURADO"
  | "INDETERMINADA"
  | "DISPONIVEL"
  | "OCUPADO"
  | "INDISPONIVEL";

export interface FalhaComunicacaoBot {
  dataOcorrencia: string;
  numeroTentativa: number;
  mensagem: string;
}

export interface ExecucaoBot {
  id: string;
  tipoBot: string;
  status: StatusExecucaoBot;
  dataSolicitacao: string;
  dataFinalizacao: string | null;
  quantidadeProcessada: number | null;
  quantidadeConcluida: number | null;
  quantidadeErro: number | null;
  mensagemResultado: string | null;
  versao: string | null;
  falhas: FalhaComunicacaoBot[];
}

export interface SituacaoBotMomentoMagico {
  situacao: SituacaoOperacionalBot;
  motivoSituacao: string;
  urlConfigurada: boolean;
  agendadorHabilitado: boolean;
  intervaloAgendador: string;
  quantidadeMaximaChassis: number;
  execucaoAtiva: boolean;
  ultimaExecucao: ExecucaoBot | null;
}
