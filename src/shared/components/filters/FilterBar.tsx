import type { FormEvent, ReactNode } from "react";
import { Eraser, Search } from "lucide-react";

import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { cn } from "@/shared/utils/utils";

interface FilterBarProps {
  children: ReactNode;
  onApply?: () => void;
  onClear?: () => void;
  applyLabel?: string;
  clearLabel?: string;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export function FilterBar({
  children,
  onApply,
  onClear,
  applyLabel = "Aplicar filtros",
  clearLabel = "Limpar",
  disabled = false,
  label = "Filtros",
  className,
}: FilterBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply?.();
  }

  return (
    <Card className={cn("p-4", className)}>
      <form
        role="search"
        aria-label={label}
        onSubmit={handleSubmit}
        className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]"
      >
        {children}

        {(onApply || onClear) && (
          <div className="flex gap-2 sm:col-span-2 lg:col-span-1 lg:justify-end">
            {onClear && (
              <Button
                type="button"
                variant="outline"
                onClick={onClear}
                disabled={disabled}
                className="flex-1 lg:flex-none"
              >
                <Eraser aria-hidden="true" />
                {clearLabel}
              </Button>
            )}
            {onApply && (
              <Button
                type="submit"
                disabled={disabled}
                className="flex-1 lg:flex-none"
              >
                <Search aria-hidden="true" />
                {applyLabel}
              </Button>
            )}
          </div>
        )}
      </form>
    </Card>
  );
}

interface FilterFieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
  className?: string;
}

export function FilterField({
  label,
  htmlFor,
  children,
  className,
}: FilterFieldProps) {
  return (
    <div className={cn("flex min-w-0 flex-col gap-1.5", className)}>
      <label htmlFor={htmlFor} className="text-sm font-medium text-label">
        {label}
      </label>
      {children}
    </div>
  );
}
