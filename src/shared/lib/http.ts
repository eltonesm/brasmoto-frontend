import axios, { AxiosError } from "axios";

import { env } from "@/shared/config/env";
import type { ApiError, FieldError, ProblemDetail } from "@/shared/types/api";

const STATUS_MESSAGES: Record<number, string> = {
  400: "A requisição contém dados inválidos.",
  401: "Acesso não autorizado.",
  403: "Você não tem permissão para acessar este recurso.",
  404: "Recurso não encontrado.",
  408: "O servidor demorou para responder.",
  409: "A operação conflita com o estado atual do recurso.",
  422: "Não foi possível processar os dados enviados.",
  429: "Muitas requisições. Aguarde e tente novamente.",
};

export class HttpError extends Error {
  readonly apiError: ApiError;

  constructor(apiError: ApiError, cause?: unknown) {
    super(apiError.detail, { cause });
    this.name = "HttpError";
    this.apiError = apiError;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function readText(
  source: Record<string, unknown>,
  ...keys: string[]
): string | undefined {
  for (const key of keys) {
    const value = source[key];

    if (typeof value === "string" && value.trim() !== "") {
      return value.trim();
    }
  }

  return undefined;
}

function readFieldErrors(body: Record<string, unknown>): FieldError[] {
  const items = body.errors ?? body.fieldErrors ?? body["invalid-params"];

  if (!Array.isArray(items)) {
    return [];
  }

  return items.filter(isRecord).flatMap((item) => {
    const message = readText(item, "message", "reason", "defaultMessage");

    return message
      ? [{ field: readText(item, "field", "name", "property") ?? "", message }]
      : [];
  });
}

function messageForStatus(status: number): string {
  if (STATUS_MESSAGES[status]) {
    return STATUS_MESSAGES[status];
  }

  return status >= 500
    ? "O servidor encontrou um erro. Tente novamente mais tarde."
    : "Não foi possível concluir a requisição.";
}

function buildError(
  kind: ApiError["kind"],
  title: string,
  detail: string,
): ApiError {
  return { kind, status: null, title, detail, fieldErrors: [] };
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof HttpError) {
    return error.apiError;
  }

  if (!axios.isAxiosError(error)) {
    return buildError(
      "unknown",
      "Erro inesperado",
      "Ocorreu um erro inesperado.",
    );
  }

  if (error.code === AxiosError.ERR_CANCELED) {
    return buildError(
      "cancelled",
      "Requisição cancelada",
      "A requisição foi cancelada.",
    );
  }

  if (
    error.code === AxiosError.ECONNABORTED ||
    error.code === AxiosError.ETIMEDOUT
  ) {
    return buildError(
      "timeout",
      "Tempo esgotado",
      "O servidor demorou para responder. Tente novamente.",
    );
  }

  if (!error.response) {
    return buildError(
      "network",
      "Falha de conexão",
      "Não foi possível conectar ao servidor.",
    );
  }

  const { status, data } = error.response;
  const body: ProblemDetail = isRecord(data) ? data : {};

  return {
    kind: "http",
    status,
    title: readText(body, "title", "error") ?? "Erro na requisição",
    detail: readText(body, "detail", "message") ?? messageForStatus(status),
    type: readText(body, "type"),
    instance: readText(body, "instance", "path"),
    fieldErrors: readFieldErrors(body),
  };
}

export const http = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: env.apiTimeoutMs,
  headers: { Accept: "application/json" },
  paramsSerializer: { indexes: null },
});

http.interceptors.request.use((config) => {
  config.headers.set("Accept-Language", "pt-BR");
  return config;
});

http.interceptors.response.use(undefined, (error: unknown) =>
  Promise.reject(new HttpError(toApiError(error), error)),
);
