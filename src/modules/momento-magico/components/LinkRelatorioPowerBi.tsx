import { ChartColumn, ExternalLink } from "lucide-react";

import { Button } from "@/shared/components/ui/button";

import { urlRelatorioPowerBi } from "../config";

export function LinkRelatorioPowerBi() {
  return (
    <Button asChild variant="outline" className="self-end">
      <a href={urlRelatorioPowerBi} target="_blank" rel="noopener noreferrer">
        <ChartColumn aria-hidden="true" />
        Relatório no Power BI
        <ExternalLink aria-hidden="true" />
        <span className="sr-only">(abre em nova aba)</span>
      </a>
    </Button>
  );
}
