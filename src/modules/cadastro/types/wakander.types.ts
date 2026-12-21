export type StatusCadastro = "INCOMPLETO" | "COMPLETO";

export type StatusFinanceiro =
  | "REGULAR"
  | "CANCELAMENTO_SOLICITADO"
  | "CANCELADO";

export type JornadaWakander =
  | "ONBOARD"
  | "LOGOU_NO_MEMBERKIT"
  | "FINALIZOU_COMECE_AQUI"
  | "JORNADA_CONHECIMENTO"
  | "JORNADA_HABILIDADE"
  | "JORNADA_CONQUISTA"
  | "VIBRANIUN";

// Dados do fiador
export interface Fiador {
  nome: string;
  cpf: string;
  telefone: string;
  idAsaas?: string | null;
  idAssinatura?: string | null;
}

// Dados de contato
export interface Contato {
  whatsapp: string;
  email: string;
}

// Informações financeiras
export interface Financeiro {
  status: StatusFinanceiro;
  ultimaAtualizacao: string;
  motivoCancelamento: string | null;
}

// Cadastro enviado ao backend
export interface CriarWakanderRequest {
  nome: string;
  cpf: string;
  dataNascimento: string;
  whatsapp: string;
  email: string;
  idMemberKit?: string | null;
  jornadaAtual?: JornadaWakander;
  fiador?: Fiador | null;
}

// Atualização completa
export interface SubstituirWakanderRequest extends CriarWakanderRequest {
  statusFinanceiro?: StatusFinanceiro;
  motivoCancelamento?: string | null;
}

// Fiador em atualização parcial
export interface FiadorParcialRequest {
  nome?: string;
  cpf?: string;
  telefone?: string;
  idAsaas?: string | null;
  idAssinatura?: string | null;
}

// Atualização parcial
export interface AtualizarWakanderParcialmenteRequest {
  nome?: string;
  cpf?: string;
  dataNascimento?: string;
  whatsapp?: string;
  email?: string;
  idMemberKit?: string | null;
  jornadaAtual?: JornadaWakander;
  fiador?: FiadorParcialRequest;
  statusFinanceiro?: StatusFinanceiro;
  motivoCancelamento?: string | null;
}

// Resposta detalhada
export interface WakanderResponse {
  idWakander: string;
  nome: string;
  dataNascimento: string;
  cpf: string;
  idMemberKit: string | null;
  statusCadastro: StatusCadastro;
  jornadaAtual: JornadaWakander;
  contato: Contato;
  financeiro: Financeiro;
  fiador: Fiador | null;
  dataCadastro: string;
  dataAtualizacao: string;
  dataCancelamento: string | null;
}

// Resposta resumida da listagem
export interface WakanderResumoResponse {
  idWakander: string;
  nome: string;
  cpf: string;
  email: string;
  telefone: string;
  statusCadastro: StatusCadastro;
  statusFinanceiro: StatusFinanceiro;
  dataCadastro: string;
  dataAtualizacao: string;
  dataCancelamento: string | null;
}

// Ordenação
export interface SortResponse {
  empty: boolean;
  sorted: boolean;
  unsorted: boolean;
}

// Paginação
export interface PageableResponse {
  pageNumber: number;
  pageSize: number;
  sort: SortResponse;
  offset: number;
  paged: boolean;
  unpaged: boolean;
}

// Resposta paginada
export interface WakanderPaginaResponse {
  content: WakanderResumoResponse[];
  pageable: PageableResponse;
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  size: number;
  number: number;
  sort: SortResponse;
  numberOfElements: number;
  empty: boolean;
}

// Filtros e paginação
export interface ListarWakandersParams {
  page?: number;
  size?: number;
  sort?: string;
  nome?: string;
  cpf?: string;
  email?: string;
  telefone?: string;
  statusCadastro?: StatusCadastro;
  statusFinanceiro?: StatusFinanceiro;
}
