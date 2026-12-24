import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { Bot, GraduationCap, House, type LucideIcon } from "lucide-react";

export type GrupoNavegacao = "bots";

export interface ModuloApp {
  path: string;
  label: string;
  subtitle?: string;
  icon: LucideIcon;
  grupo?: GrupoNavegacao;
  Component: LazyExoticComponent<ComponentType>;
}

export const homePath = "/inicio";

export const gruposNavegacao: Record<GrupoNavegacao, { label: string; icon: LucideIcon }> = {
  bots: { label: "Bots", icon: Bot },
};

export const appModules: ModuloApp[] = [
  {
    path: "inicio",
    label: "Início",
    subtitle: "Central de monitoramento das automações",
    icon: House,
    Component: lazy(() =>
      import("@/modules/inicio/routes").then((module) => ({
        default: module.InicioRoutes,
      })),
    ),
  },
  {
    path: "momento-magico",
    label: "Momento Mágico",
    subtitle: "Central de Operações · Automação da Academia de Vendas",
    icon: GraduationCap,
    grupo: "bots",
    Component: lazy(() =>
      import("@/modules/momento-magico/routes").then((module) => ({
        default: module.MomentoMagicoRoutes,
      })),
    ),
  },
];
