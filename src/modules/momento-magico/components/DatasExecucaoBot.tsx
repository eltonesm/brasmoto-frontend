import { EstadoConsulta } from "@/shared/components/common/EstadoConsulta";
import { formatarDataHora } from "@/shared/utils/formatadores";

import { useUltimasDatasExecucao } from "../hooks/useConsultasMomentoMagico";
import type { UltimasDatasExecucao } from "../types/momento-magico";

const datasExibidas: { campo: keyof UltimasDatasExecucao; rotulo: string }[] = [
  { campo: "ultimoEnvio", rotulo: "Último envio" },
  { campo: "ultimoAceite", rotulo: "Última resposta do bot" },
  { campo: "ultimaFinalizacao", rotulo: "Última execução finalizada" },
];

export function DatasExecucaoBot() {
  const consulta = useUltimasDatasExecucao();
  const datas = consulta.data;

  return (
    <EstadoConsulta
      consulta={consulta}
      rotuloCarregamento="Carregando datas..."
      tituloErro="Não foi possível carregar as datas do bot"
    >
      {datas && (
        <dl className="divide-y rounded-md border bg-muted/40 px-3 text-sm">
          {datasExibidas.map(({ campo, rotulo }) => (
            <div key={campo} className="flex flex-wrap justify-between gap-x-3 py-2">
              <dt className="text-subtitle">{rotulo}</dt>
              <dd className="font-semibold text-value tabular-nums">{formatarDataHora(datas[campo])}</dd>
            </div>
          ))}
        </dl>
      )}
    </EstadoConsulta>
  );
}
