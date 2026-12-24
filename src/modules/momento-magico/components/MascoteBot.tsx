import { BotOff, CircleHelp, Settings, type LucideIcon } from "lucide-react";

import mascote from "@/assets/brand/brasmoto-bot-mascote.png";
import mascoteTrabalhando from "@/assets/brand/brasmoto-bot-trabalhando.png";
import { cn } from "@/shared/utils/utils";

import type { SituacaoOperacionalBot } from "../types/momento-magico";

interface MascoteBotProps {
  situacao: SituacaoOperacionalBot;
}

const iconeDaSituacao: Record<Exclude<SituacaoOperacionalBot, "DISPONIVEL" | "OCUPADO">, LucideIcon> = {
  NAO_CONFIGURADO: Settings,
  INDETERMINADA: CircleHelp,
  INDISPONIVEL: BotOff,
};

export function MascoteBot({ situacao }: MascoteBotProps) {
  if (situacao === "DISPONIVEL") {
    return (
      <img
        src={mascote}
        alt="Mascote do bot Brasmoto: pronto para trabalhar"
        width={1312}
        height={1199}
        className="h-auto w-36 shrink-0 animate-flutuar object-contain motion-reduce:animate-none sm:w-44"
      />
    );
  }

  if (situacao === "OCUPADO") {
    return (
      <img
        src={mascoteTrabalhando}
        alt="Mascote do bot Brasmoto: bot trabalhando"
        width={1312}
        height={1199}
        className="h-auto w-36 shrink-0 animate-trabalhar object-contain motion-reduce:animate-none sm:w-44"
      />
    );
  }

  const Icone = iconeDaSituacao[situacao];

  return (
    <div className="flex size-24 shrink-0 items-center justify-center sm:size-28" aria-hidden="true">
      <span
        className={cn(
          "flex size-20 items-center justify-center rounded-full border",
          situacao === "INDISPONIVEL"
            ? "border-destructive/30 bg-destructive/5 text-destructive"
            : "border-border bg-muted text-subtitle",
        )}
      >
        <Icone className="size-10" />
      </span>
    </div>
  );
}
