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

const quantidadeDivisoes = 5;

function calcularEscala(maiorValor: number): number[] {
  const aproximado = Math.max(1, maiorValor) / quantidadeDivisoes;
  const grandeza = 10 ** Math.floor(Math.log10(aproximado));
  const proporcao = aproximado / grandeza;
  const fator = proporcao <= 1 ? 1 : proporcao <= 2 ? 2 : proporcao <= 5 ? 5 : 10;
  const passo = Math.max(1, fator * grandeza);
  const topo = Math.max(passo, Math.ceil(maiorValor / passo) * passo);
  return Array.from({ length: Math.round(topo / passo) + 1 }, (_, indice) => indice * passo);
}

export function GraficoColunas({ itens, descricao }: GraficoColunasProps) {
  const escala = calcularEscala(Math.max(0, ...itens.map((item) => item.valor)));
  const topo = escala[escala.length - 1];

  return (
    <figure aria-label={descricao} className="grid h-full grid-cols-[auto_1fr] grid-rows-[1fr_auto] gap-x-2">
      <div aria-hidden="true" className="relative pt-5">
        <span className="invisible block h-0 text-[0.625rem] tabular-nums sm:text-xs">{formatarNumero(topo)}</span>
        <div className="relative h-full">
          {escala.map((marca) => (
            <span
              key={marca}
              className="absolute right-0 translate-y-1/2 text-[0.625rem] text-subtitle tabular-nums sm:text-xs"
              style={{ bottom: `${(marca / topo) * 100}%` }}
            >
              {formatarNumero(marca)}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-5">
        <div className="relative h-full border-b border-l">
          {escala.slice(1).map((marca) => (
            <span
              key={marca}
              aria-hidden="true"
              className="absolute inset-x-0 border-t border-border/70"
              style={{ bottom: `${(marca / topo) * 100}%` }}
            />
          ))}

          <ul className="absolute inset-0 flex items-end gap-1 px-1 sm:gap-1.5">
            {itens.map((item) => (
              <li key={item.chave} className="relative flex h-full min-w-0 flex-1 items-end">
                <span className="sr-only">
                  {item.rotuloCompleto}: {formatarNumero(item.valor)}
                </span>
                {item.valor > 0 && (
                  <span
                    aria-hidden="true"
                    className="relative block w-full rounded-t-sm bg-chart-1"
                    style={{ height: `max(2px, ${(item.valor / topo) * 100}%)` }}
                  >
                    <span className="absolute inset-x-0 -top-5 text-center text-[0.625rem] font-semibold text-value tabular-nums sm:text-xs">
                      {formatarNumero(item.valor)}
                    </span>
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <span aria-hidden="true" />
      <div aria-hidden="true" className="flex gap-1 px-1 pt-1 sm:gap-1.5">
        {itens.map((item) => (
          <span key={item.chave} className="min-w-0 flex-1 text-center text-[0.625rem] text-subtitle sm:text-xs">
            {item.rotulo}
          </span>
        ))}
      </div>
    </figure>
  );
}
