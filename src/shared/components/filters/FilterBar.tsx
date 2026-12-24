import { useId, useState, type FormEvent, type ReactNode } from "react";
import { Eraser, RefreshCw, Search, SlidersHorizontal } from "lucide-react";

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
  variante?: "cartao" | "cabecalho";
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
  variante = "cartao",
  className,
}: FilterBarProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onApply?.();
  }

  if (variante === "cabecalho") {
    return (
      <FilterBarCabecalho
        onApply={onApply}
        onClear={onClear}
        applyLabel={applyLabel}
        clearLabel={clearLabel}
        disabled={disabled}
        label={label}
        className={className}
        onSubmit={handleSubmit}
      >
        {children}
      </FilterBarCabecalho>
    );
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

interface FilterBarCabecalhoProps extends Omit<FilterBarProps, "variante"> {
  applyLabel: string;
  clearLabel: string;
  label: string;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function FilterBarCabecalho({
  children,
  onApply,
  onClear,
  applyLabel,
  clearLabel,
  disabled,
  label,
  className,
  onSubmit,
}: FilterBarCabecalhoProps) {
  const [aberto, setAberto] = useState(false);
  const formularioId = useId();

  return (
    <div className={cn("w-full", className)}>
      <Button
        type="button"
        variant="secondary"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls={formularioId}
        className="w-full md:hidden"
      >
        <SlidersHorizontal aria-hidden="true" />
        {aberto ? "Ocultar filtros" : "Filtros"}
      </Button>

      <form
        id={formularioId}
        role="search"
        aria-label={label}
        onSubmit={onSubmit}
        className={cn(
          "mt-3 grid items-end gap-3 sm:grid-cols-3 md:mt-0 md:flex md:flex-wrap md:justify-end",
          "[&_label]:text-xs [&_label]:font-semibold [&_label]:text-highlight-foreground",
          aberto ? "grid" : "hidden",
        )}
      >
        <div className="contents md:flex md:flex-wrap md:items-end md:gap-3 md:[&>*]:w-40">{children}</div>

        {(onApply || onClear) && (
          <div className="flex gap-2 sm:col-span-3 md:col-span-1">
            {onClear && (
              <Button
                type="button"
                variant="outline"
                onClick={onClear}
                disabled={disabled}
                className="h-10 flex-1 px-5 font-semibold md:flex-none"
              >
                <RefreshCw aria-hidden="true" />
                {clearLabel}
              </Button>
            )}
            {onApply && (
              <Button type="submit" variant="secondary" disabled={disabled} className="h-10 flex-1 px-5 font-semibold md:flex-none">
                <Search aria-hidden="true" />
                {applyLabel}
              </Button>
            )}
          </div>
        )}
      </form>
    </div>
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
