function readRequired(name: string, value: unknown): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new Error(`Variável de ambiente obrigatória não definida: ${name}`);
  }

  return value.trim();
}

function isHttpUrl(value: string): boolean {
  try {
    const { protocol } = new URL(value);
    return protocol === "http:" || protocol === "https:";
  } catch {
    return false;
  }
}

function readApiUrl(name: string, value: unknown): string {
  const url = readRequired(name, value);

  if (!url.startsWith("/") && !isHttpUrl(url)) {
    throw new Error(
      `${name} deve ser um caminho relativo (ex.: /api) ou uma URL http(s) absoluta.`,
    );
  }

  return url.length > 1 ? url.replace(/\/+$/, "") : url;
}

function readPositiveInteger(
  name: string,
  value: unknown,
  fallback: number,
): number {
  if (value === undefined || value === "") {
    return fallback;
  }

  const parsed = Number(value);

  if (!Number.isInteger(parsed) || parsed <= 0) {
    throw new Error(`${name} deve ser um número inteiro positivo.`);
  }

  return parsed;
}

export const env = {
  apiBaseUrl: readApiUrl(
    "VITE_API_BASE_URL",
    import.meta.env.VITE_API_BASE_URL,
  ),
  apiTimeoutMs: readPositiveInteger(
    "VITE_API_TIMEOUT_MS",
    import.meta.env.VITE_API_TIMEOUT_MS,
    15_000,
  ),
} as const;
