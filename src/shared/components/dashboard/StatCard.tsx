import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { StatusVariant } from "@/shared/components/common/StatusBadge";
import { Card } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/utils";

const numberFormatter = new Intl.NumberFormat("pt-BR");

const accentClasses: Record<StatusVariant, string> = {
  success: "border-l-success",
  warning: "border-l-warning",
  error: "border-l-destructive",
  info: "border-l-secondary",
  neutral: "border-l-border",
};

const iconClasses: Record<StatusVariant, string> = {
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  error: "bg-destructive/10 text-destructive",
  info: "bg-secondary text-secondary-foreground",
  neutral: "bg-muted text-subtitle",
};

interface StatCardProps {
  title: string;
  value: number | string;
  description?: ReactNode;
  icon?: LucideIcon;
  variant?: StatusVariant;
  className?: string;
}

export function StatCard({
  title,
  value,
  description,
  icon: Icon,
  variant = "neutral",
  className,
}: StatCardProps) {
  return (
    <Card
      className={cn(
        "flex min-w-0 flex-col gap-3 border-l-4 p-5",
        accentClasses[variant],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-medium text-subtitle">{title}</p>
        {Icon && (
          <span
            className={cn(
              "flex size-10 shrink-0 items-center justify-center rounded-lg",
              iconClasses[variant],
            )}
          >
            <Icon className="size-5" aria-hidden="true" />
          </span>
        )}
      </div>

      <p className="text-2xl font-bold break-words text-value tabular-nums sm:text-3xl">
        {typeof value === "number" ? numberFormatter.format(value) : value}
      </p>

      {description && (
        <p className="text-sm text-muted-foreground">{description}</p>
      )}
    </Card>
  );
}
