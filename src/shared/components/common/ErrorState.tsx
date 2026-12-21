import type { ReactNode } from "react";
import { RefreshCw, TriangleAlert } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/utils/utils";

interface ErrorStateProps {
  title?: string;
  description?: ReactNode;
  onRetry?: () => void;
  retryLabel?: string;
  isRetrying?: boolean;
  className?: string;
}

export function ErrorState({
  title = "Não foi possível carregar as informações",
  description,
  onRetry,
  retryLabel = "Tentar novamente",
  isRetrying = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex flex-col items-center gap-3 px-4 py-10 text-center",
        className,
      )}
    >
      <TriangleAlert className="size-8 text-secondary" aria-hidden="true" />

      <div className="space-y-1">
        <p className="font-semibold text-foreground">{title}</p>
        {description && <p className="text-sm text-subtitle">{description}</p>}
      </div>

      {onRetry && (
        <Button onClick={onRetry} disabled={isRetrying}>
          <RefreshCw
            className={cn(isRetrying && "animate-spin motion-reduce:animate-none")}
            aria-hidden="true"
          />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
