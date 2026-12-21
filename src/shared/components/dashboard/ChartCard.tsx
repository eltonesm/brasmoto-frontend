import { useId, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

import { SectionHeader } from "@/shared/components/common/SectionHeader";
import { Card, CardContent, CardHeader } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/utils";

interface ChartCardProps {
  title: string;
  description?: ReactNode;
  icon?: LucideIcon;
  actions?: ReactNode;
  height?: number | string;
  children: ReactNode;
  className?: string;
}

export function ChartCard({
  title,
  description,
  icon,
  actions,
  height = 300,
  children,
  className,
}: ChartCardProps) {
  const titleId = useId();

  return (
    <Card
      role="region"
      aria-labelledby={titleId}
      className={cn("flex min-w-0 flex-col", className)}
    >
      <CardHeader>
        <SectionHeader
          titleId={titleId}
          title={title}
          description={description}
          icon={icon}
          actions={actions}
        />
      </CardHeader>

      <CardContent className="min-w-0 flex-1">
        <div className="w-full min-w-0" style={{ height }}>
          {children}
        </div>
      </CardContent>
    </Card>
  );
}
