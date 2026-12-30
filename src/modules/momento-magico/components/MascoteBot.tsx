import mascote from "@/assets/brand/brasmoto-bot-mascote.png";
import mascoteTrabalhando from "@/assets/brand/brasmoto-bot-trabalhando.png";
import { cn } from "@/shared/utils/utils";

import type { AtividadeBot } from "../types/momento-magico";
import { apresentacaoAtividadeBot } from "../utils/rotulos";

const imagemDaAtividade: Record<AtividadeBot, { origem: string; animacao: string }> = {
  AGUARDANDO: { origem: mascote, animacao: "animate-flutuar" },
  TRABALHANDO: { origem: mascoteTrabalhando, animacao: "animate-trabalhar" },
};

interface MascoteBotProps {
  atividade: AtividadeBot;
}

export function MascoteBot({ atividade }: MascoteBotProps) {
  const { origem, animacao } = imagemDaAtividade[atividade];

  return (
    <img
      src={origem}
      alt={`Mascote do bot Brasmoto: ${apresentacaoAtividadeBot[atividade]}`}
      width={1312}
      height={1199}
      className={cn("h-auto w-44 shrink-0 object-contain motion-reduce:animate-none", animacao)}
    />
  );
}
