import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/shared/utils/utils";

export type StatusVariant = "success" | "warning" | "error" | "info" | "neutral";

const variantClasses: Record<
  StatusVariant,
  { badge: string; marker: string; icon: string }
> = {
  success: {
    badge: "border-success/40 bg-success/10",
    marker: "bg-success",
    icon: "text-success",
  },
  warning: {
    badge: "border-warning/60 bg-warning/15",
    marker: "bg-warning",
    icon: "text-warning-foreground",
  },
  error: {
    badge: "border-destructive/30 bg-destructive/5",
    marker: "bg-destructive",
    icon: "text-destructive",
  },
  info: {
    badge: "border-secondary/30 bg-secondary/5",
    marker: "bg-secondary",
    icon: "text-secondary",
  },
  neutral: {
    badge: "border-border bg-muted",
    marker: "bg-muted-foreground",
    icon: "text-subtitle",
  },
};

interface StatusBadgeProps {
  children: ReactNode;
  variant?: StatusVariant;
  icon?: LucideIcon;
  className?: string;
}

export function StatusBadge({
  children,
  variant = "neutral",
  icon: Icon,
  className,
}: StatusBadgeProps) {
  const classes = variantClasses[variant];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium whitespace-nowrap text-foreground",
        classes.badge,
        className,
      )}
    >
      {Icon ? (
        <Icon className={cn("size-3.5 shrink-0", classes.icon)} aria-hidden="true" />
      ) : (
        <span
          className={cn("size-2 shrink-0 rounded-full", classes.marker)}
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}
