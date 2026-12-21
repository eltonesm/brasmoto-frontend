import { Navigate, Route, Routes } from "react-router";

import { MainLayout } from "@/app/layouts/MainLayout";
import { appModules, homePath } from "@/app/routes/modules";
import { NotFound } from "@/shared/components/common/NotFound";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route index element={<Navigate to={homePath} replace />} />

        {appModules.map(({ path, Component }) => (
          <Route key={path} path={`${path}/*`} element={<Component />} />
        ))}

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
