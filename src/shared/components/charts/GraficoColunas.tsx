import { formatarNumero } from "@/shared/utils/formatadores";

export interface ItemGraficoColunas {
  chave: string;
  rotulo: string;
  rotuloCompleto: string;
  valor: number;
}

interface GraficoColunasProps {
  itens: ItemGraficoColunas[];
  descricao: string;
}

export function GraficoColunas({ itens, descricao }: GraficoColunasProps) {
  const maiorValor = Math.max(1, ...itens.map((item) => item.valor));

  return (
    <ul aria-label={descricao} className="flex h-full items-stretch gap-1 sm:gap-1.5">
      {itens.map((item) => (
        <li key={item.chave} className="flex min-w-0 flex-1 flex-col items-center gap-1">
          <span className="sr-only">
            {item.rotuloCompleto}: {formatarNumero(item.valor)}
          </span>
          <span
            aria-hidden="true"
            className="text-[0.625rem] font-semibold text-value tabular-nums sm:text-xs"
          >
            {formatarNumero(item.valor)}
          </span>
          <span className="flex w-full flex-1 items-end" aria-hidden="true">
            <span
              className="block w-full rounded-t-sm bg-chart-1 bg-linear-to-t from-chart-2 to-chart-1"
              style={{
                height: item.valor > 0 ? `max(2px, ${(item.valor / maiorValor) * 100}%)` : "0",
              }}
            />
          </span>
          <span aria-hidden="true" className="w-full border-t pt-1 text-center text-[0.625rem] text-subtitle sm:text-xs">
            {item.rotulo}
          </span>
        </li>
      ))}
    </ul>
  );
}
