import type { ComponentProps } from "react";

import { fieldClassName } from "@/shared/components/ui/field-styles";
import { cn } from "@/shared/utils/utils";

function Input({ className, ...props }: ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn(fieldClassName, className)}
      {...props}
    />
  );
}

export { Input };
