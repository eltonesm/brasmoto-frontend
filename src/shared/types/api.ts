export interface PageMetadata {
  size: number;
  number: number;
  totalElements: number;
  totalPages: number;
}

export interface Page<T> {
  content: T[];
  page: PageMetadata;
}

export interface PageParams {
  page?: number;
  size?: number;
  sort?: string | string[];
}

export interface ProblemDetail {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  [extension: string]: unknown;
}

export interface FieldError {
  field: string;
  message: string;
}

export type ApiErrorKind =
  | "http"
  | "network"
  | "timeout"
  | "cancelled"
  | "unknown";

export interface ApiError {
  kind: ApiErrorKind;
  status: number | null;
  title: string;
  detail: string;
  type?: string;
  instance?: string;
  fieldErrors: FieldError[];
}
