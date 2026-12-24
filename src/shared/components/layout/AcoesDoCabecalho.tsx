import { createContext, useContext, type ReactNode } from "react";
import { createPortal } from "react-dom";

const DestinoAcoesContext = createContext<HTMLElement | null>(null);

interface ProvedorAcoesDoCabecalhoProps {
  destino: HTMLElement | null;
  children: ReactNode;
}

export function ProvedorAcoesDoCabecalho({ destino, children }: ProvedorAcoesDoCabecalhoProps) {
  return <DestinoAcoesContext value={destino}>{children}</DestinoAcoesContext>;
}

interface AcoesDoCabecalhoProps {
  children: ReactNode;
}

export function AcoesDoCabecalho({ children }: AcoesDoCabecalhoProps) {
  const destino = useContext(DestinoAcoesContext);
  return destino ? createPortal(children, destino) : null;
}
