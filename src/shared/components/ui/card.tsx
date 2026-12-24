import type { ComponentProps } from "react";

import { cn } from "@/shared/utils/utils";

function Card({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card"
      className={cn(
        "rounded-xl border bg-card text-card-foreground shadow-sm",
        className,
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("rounded-t-xl px-5 pt-4", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: ComponentProps<"div">) {
  return (
    <div data-slot="card-content" className={cn("p-5", "[[data-slot=card-header]+&]:pt-4", className)} {...props} />
  );
}

export { Card, CardContent, CardHeader };
