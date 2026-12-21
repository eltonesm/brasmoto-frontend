import { LoaderCircle } from "lucide-react";

import { cn } from "@/shared/utils/utils";

interface LoadingStateProps {
  label?: string;
  layout?: "block" | "inline";
  className?: string;
}

export function LoadingState({
  label = "Carregando...",
  layout = "block",
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex items-center gap-2 text-sm text-subtitle",
        layout === "block" && "justify-center px-4 py-10",
        className,
      )}
    >
      <LoaderCircle
        className="size-4 shrink-0 animate-spin motion-reduce:animate-none"
        aria-hidden="true"
      />
      {label}
    </div>
  );
}
