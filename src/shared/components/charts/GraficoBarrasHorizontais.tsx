import { formatarNumero } from "@/shared/utils/formatadores";

export interface ItemGraficoBarras {
  chave: string;
  rotulo: string;
  valor: number;
  detalhe?: string;
}

interface GraficoBarrasHorizontaisProps {
  itens: ItemGraficoBarras[];
  descricao: string;
}

export function GraficoBarrasHorizontais({ itens, descricao }: GraficoBarrasHorizontaisProps) {
  const maiorValor = Math.max(1, ...itens.map((item) => item.valor));

  return (
    <ul aria-label={descricao} className="flex h-full flex-col justify-center gap-3 overflow-y-auto">
      {itens.map((item) => (
        <li
          key={item.chave}
          className="grid grid-cols-[4.5rem_minmax(0,1fr)_auto] items-center gap-3 text-sm"
        >
          <span className="truncate font-semibold text-label" title={item.rotulo}>
            {item.rotulo}
          </span>
          <span className="h-6 overflow-hidden rounded-sm bg-muted" aria-hidden="true">
            <span
              className="block h-full rounded-sm bg-chart-1 bg-linear-to-r from-chart-2 to-chart-1"
              style={{ width: `${(item.valor / maiorValor) * 100}%` }}
            />
          </span>
          <span className="text-right font-semibold text-value tabular-nums">
            {formatarNumero(item.valor)}
            <span className="sr-only">{item.detalhe ? `, ${item.detalhe}` : ""}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}
