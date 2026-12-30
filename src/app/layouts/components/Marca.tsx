import logo from "@/assets/brand/grupo-brasileiro-logo.png";
import { cn } from "@/shared/utils/utils";

interface MarcaProps {
  compacta: boolean;
  className?: string;
}

export function Marca({ compacta, className }: MarcaProps) {
  return (
    <div className={cn("flex items-center justify-center rounded-2xl bg-white p-3 shadow-sm", className)}>
      {compacta ? (
        <img
          src={`${import.meta.env.BASE_URL}grupo-brasileiro-icone.png`}
          alt="Grupo Brasileiro"
          width={256}
          height={256}
          className="h-auto w-12"
        />
      ) : (
        <img src={logo} alt="Grupo Brasileiro" width={800} height={327} className="h-16 w-auto object-contain" />
      )}
    </div>
  );
}
