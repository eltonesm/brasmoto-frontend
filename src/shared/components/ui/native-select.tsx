import type { ComponentProps } from "react";
import { ChevronDown } from "lucide-react";

import { fieldClassName } from "@/shared/components/ui/field-styles";
import { cn } from "@/shared/utils/utils";

function NativeSelect({ className, ...props }: ComponentProps<"select">) {
  return (
    <div data-slot="native-select-wrapper" className="relative">
      <select
        data-slot="native-select"
        className={cn(fieldClassName, "cursor-pointer appearance-none pr-9", className)}
        {...props}
      />
      <ChevronDown
        className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-subtitle"
        aria-hidden="true"
      />
    </div>
  );
}

export { NativeSelect };
