import { Component, type ReactNode } from "react";

import { ErrorState } from "@/shared/components/common/ErrorState";
import { Card } from "@/shared/components/ui/card";

interface ModuleErrorBoundaryProps {
  children: ReactNode;
}

interface ModuleErrorBoundaryState {
  hasError: boolean;
}

export class ModuleErrorBoundary extends Component<
  ModuleErrorBoundaryProps,
  ModuleErrorBoundaryState
> {
  state: ModuleErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ModuleErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <Card>
        <ErrorState
          title="Não foi possível carregar este módulo"
          description="Verifique sua conexão e tente novamente. Se o problema continuar, a aplicação pode ter sido atualizada e precisa ser recarregada."
          onRetry={() => window.location.reload()}
        />
      </Card>
    );
  }
}
