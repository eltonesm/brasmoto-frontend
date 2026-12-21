import { Link } from "react-router";

import { Button } from "@/shared/components/ui/button";

export function NotFound() {
  return (
    <section className="flex flex-col items-start gap-4">
      <div className="space-y-1">
        <p className="text-sm font-semibold text-secondary">Erro 404</p>
        <h2 className="text-2xl font-bold">Página não encontrada</h2>
        <p className="text-sm text-subtitle">
          O endereço acessado não existe ou não está disponível.
        </p>
      </div>

      <Button asChild>
        <Link to="/">Voltar ao início</Link>
      </Button>
    </section>
  );
}
