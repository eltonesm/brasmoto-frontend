import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { cn } from "@/shared/utils/utils";

interface SectionHeaderProps {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  actions?: ReactNode;
  as?: "h2" | "h3";
  titleId?: string;
  className?: string;
}

export function SectionHeader({
  title,
  description,
  icon: Icon,
  actions,
  as: Heading = "h2",
  titleId,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-start justify-between gap-3",
        className,
      )}
    >
      <div className="flex min-w-0 items-start gap-3">
        {Icon && (
          <Icon
            className="mt-0.5 size-5 shrink-0 text-secondary"
            aria-hidden="true"
          />
        )}
        <div className="min-w-0 space-y-0.5">
          <Heading
            id={titleId}
            className="text-base font-semibold text-foreground"
          >
            {title}
          </Heading>
          {description && <p className="text-sm text-subtitle">{description}</p>}
        </div>
      </div>

      {actions && (
        <div className="flex shrink-0 flex-wrap items-center gap-2">
          {actions}
        </div>
      )}
    </div>
  );
}
