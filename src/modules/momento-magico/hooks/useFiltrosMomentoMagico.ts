import { useState } from "react";

import type { FiltrosMomentoMagico } from "../types/momento-magico";

export function criarFiltrosIniciais(): FiltrosMomentoMagico {
  const hoje = new Date();
  return { loja: null, ano: hoje.getFullYear(), mes: hoje.getMonth() + 1 };
}

export function useFiltrosMomentoMagico() {
  const [filtrosAplicados, aplicarFiltros] = useState(criarFiltrosIniciais);
  return { filtrosAplicados, aplicarFiltros };
}
