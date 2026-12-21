import { Route, Routes } from "react-router";

import { NotFound } from "@/shared/components/common/NotFound";

import { MomentoMagicoPage } from "./pages/MomentoMagicoPage";

export function MomentoMagicoRoutes() {
  return (
    <Routes>
      <Route index element={<MomentoMagicoPage />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
