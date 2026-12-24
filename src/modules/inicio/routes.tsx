import { Route, Routes } from "react-router";

import { NotFound } from "@/shared/components/common/NotFound";

import { InicioPage } from "./pages/InicioPage";

export function InicioRoutes() {
  return (
    <Routes>
      <Route index element={<InicioPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
