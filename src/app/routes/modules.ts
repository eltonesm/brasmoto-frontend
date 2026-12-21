import { lazy } from "react";
import { GraduationCap } from "lucide-react";

export const homePath = "/momento-magico";

export const appModules = [
  {
    path: "momento-magico",
    label: "Momento Mágico",
    subtitle: "Central de Operações · Automação da Academia de Vendas",
    icon: GraduationCap,
    Component: lazy(() =>
      import("@/modules/momento-magico/routes").then((module) => ({
        default: module.MomentoMagicoRoutes,
      })),
    ),
  },
];
