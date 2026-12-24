import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import type { StatusVariant } from "@/shared/components/common/StatusBadge";
import { Card } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/utils";

const numberFormatter = new Intl.NumberFormat("pt-BR");

const valueClasses: Record<StatusVariant, string> = {
  success: "text-value",
  warning: "text-value",
  error: "text-destructive",
  info: "text-value",
  neutral: "text-value",
};

const iconClasses: Record<StatusVariant, string> = {
  success: "bg-success text-success-foreground",
  warning: "bg-warning text-warning-foreground",
  error: "bg-destructive/15 text-destructive",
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
        "flex min-w-0 flex-col gap-1 p-4",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <p className="text-sm font-semibold text-value">{title}</p>
        {Icon && (
          <span
            className={cn(
              "flex size-11 shrink-0 items-center justify-center rounded-xl shadow-sm",
              iconClasses[variant],
            )}
          >
            <Icon className="size-6" aria-hidden="true" />
          </span>
        )}
      </div>

      <p className={cn("-mt-3 text-3xl font-bold break-words tabular-nums", valueClasses[variant])}>
        {typeof value === "number" ? numberFormatter.format(value) : value}
      </p>

      {description && (
        <p className="text-sm text-subtitle">{description}</p>
      )}
    </Card>
  );
}
