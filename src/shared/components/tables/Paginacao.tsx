import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import type { PageMetadata } from "@/shared/types/api";
import { formatarNumero } from "@/shared/utils/formatadores";

interface PaginacaoProps {
  pagina: PageMetadata;
  aoMudarPagina: (pagina: number) => void;
  desabilitada?: boolean;
}

export function Paginacao({ pagina, aoMudarPagina, desabilitada = false }: PaginacaoProps) {
  const paginaAtual = pagina.number + 1;
  const totalPaginas = Math.max(1, pagina.totalPages);

  return (
    <nav
      aria-label="Paginação"
      className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-sm text-subtitle"
    >
      <p>
        {formatarNumero(pagina.totalElements)}{" "}
        {pagina.totalElements === 1 ? "registro" : "registros"} · Página{" "}
        {formatarNumero(paginaAtual)} de {formatarNumero(totalPaginas)}
      </p>

      {totalPaginas > 1 && (
        <div className="flex gap-2">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => aoMudarPagina(pagina.number - 1)}
            disabled={desabilitada || paginaAtual <= 1}
          >
            <ChevronLeft aria-hidden="true" />
            Anterior
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => aoMudarPagina(pagina.number + 1)}
            disabled={desabilitada || paginaAtual >= totalPaginas}
          >
            Próxima
            <ChevronRight aria-hidden="true" />
          </Button>
        </div>
      )}
    </nav>
  );
}
