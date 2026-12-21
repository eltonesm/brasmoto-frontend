import { Navigate, Route, Routes } from "react-router";

import { ClientesPage } from "./pages/ClientesPage";
import { ClienteFormPage } from "./pages/ClienteFormPage";
import { ClienteEditarPage } from "./pages/ClienteEditarPage";

export function CadastroRoutes() {
  return (
    <Routes>
      <Route index element={<Navigate to="clientes" replace />} />

      <Route path="clientes" element={<ClientesPage />} />

      <Route path="clientes/novo" element={<ClienteFormPage />} />

      <Route path="clientes/:id/editar" element={<ClienteEditarPage />} />
    </Routes>
  );
}
