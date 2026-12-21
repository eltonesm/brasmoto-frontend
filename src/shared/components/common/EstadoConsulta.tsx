import type { ReactNode } from "react";
import { RefreshCw } from "lucide-react";

import { EmptyState } from "@/shared/components/common/EmptyState";
import { ErrorState } from "@/shared/components/common/ErrorState";
import { LoadingState } from "@/shared/components/common/LoadingState";
import { Button } from "@/shared/components/ui/button";
import { HttpError } from "@/shared/lib/http";
import { cn } from "@/shared/utils/utils";

interface ConsultaAcompanhada {
  data: unknown;
  error: unknown;
  isPending: boolean;
  isError: boolean;
  isFetching: boolean;
  refetch: () => unknown;
}

interface EstadoConsultaProps {
  consulta: ConsultaAcompanhada;
  vazio?: boolean;
  estadoVazio?: ReactNode;
  tituloErro?: string;
  rotuloCarregamento?: string;
  children: ReactNode;
}

function descreverErro(erro: unknown): string | undefined {
  return erro instanceof HttpError ? erro.apiError.detail : undefined;
}

export function EstadoConsulta({
  consulta,
  vazio = false,
  estadoVazio,
  tituloErro,
  rotuloCarregamento,
  children,
}: EstadoConsultaProps) {
  const tentarNovamente = () => void consulta.refetch();

  if (consulta.isPending) {
    return <LoadingState label={rotuloCarregamento} />;
  }

  if (consulta.isError && consulta.data === undefined) {
    return (
      <ErrorState
        title={tituloErro}
        description={descreverErro(consulta.error)}
        onRetry={tentarNovamente}
        isRetrying={consulta.isFetching}
      />
    );
  }

  return (
    <div className="flex h-full min-w-0 flex-col gap-3">
      {consulta.isError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-warning/60 bg-warning/15 px-3 py-2 text-sm text-foreground"
        >
          <span>Não foi possível atualizar. Exibindo os últimos dados carregados.</span>
          <Button
            type="button"
            size="xs"
            variant="outline"
            onClick={tentarNovamente}
            disabled={consulta.isFetching}
          >
            <RefreshCw
              className={cn(consulta.isFetching && "animate-spin motion-reduce:animate-none")}
              aria-hidden="true"
            />
            Atualizar
          </Button>
        </div>
      )}
      {vazio ? (estadoVazio ?? <EmptyState />) : children}
    </div>
  );
}
