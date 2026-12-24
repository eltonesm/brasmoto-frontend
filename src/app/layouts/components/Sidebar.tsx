import { useEffect, useId, useRef, useState } from "react";
import { NavLink, matchPath, useLocation } from "react-router";
import { ChevronDown, PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

import { appModules, gruposNavegacao, type GrupoNavegacao, type ModuloApp } from "@/app/routes/modules";
import logo from "@/assets/brand/brasmoto-logo-transparente.png";
import { cn } from "@/shared/utils/utils";

interface SidebarProps {
  id: string;
  collapsed: boolean;
  isMobile: boolean;
  open: boolean;
  onClose: () => void;
  onNavigate: () => void;
  onToggleCollapse: () => void;
}

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sidebar-primary";

const modulosSemGrupo = appModules.filter((modulo) => !modulo.grupo);

const gruposComModulos = (Object.keys(gruposNavegacao) as GrupoNavegacao[])
  .map((grupo) => ({ grupo, modulos: appModules.filter((modulo) => modulo.grupo === grupo) }))
  .filter(({ modulos }) => modulos.length > 0);

export function Sidebar({
  id,
  collapsed,
  isMobile,
  open,
  onClose,
  onNavigate,
  onToggleCollapse,
}: SidebarProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isMobile && open) {
      closeButtonRef.current?.focus();
    }
  }, [isMobile, open]);

  return (
    <aside
      id={id}
      aria-label="Menu lateral"
      inert={isMobile && !open}
      className={cn(
        "bg-navigation-gradient fixed inset-y-0 left-0 z-40 flex h-dvh flex-col overflow-hidden text-sidebar-foreground transition-[width,translate] duration-300 ease-in-out motion-reduce:transition-none",
        isMobile && "w-72 max-w-[85vw]",
        isMobile && !open && "-translate-x-full",
        !isMobile && (collapsed ? "w-20" : "w-64"),
      )}
    >
      <div className={cn("flex items-start gap-2 p-4", collapsed && "px-3")}>
        <div className="min-w-0 flex-1 space-y-3">
          <div className="rounded-xl bg-white p-2 shadow-sm">
            {collapsed ? (
              <img
                src={`${import.meta.env.BASE_URL}brasmoto-icon.svg`}
                alt="Brasmoto"
                className="mx-auto w-10"
              />
            ) : (
              <img src={logo} alt="Brasmoto" width={2172} height={724} className="mx-auto h-12 w-auto object-contain" />
            )}
          </div>

          {!collapsed && (
            <p className="truncate text-center text-xs font-semibold tracking-wide text-sidebar-foreground uppercase">Central de Monitoramento</p>
          )}
        </div>

        {isMobile && (
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className={cn(
              "rounded-md p-2 transition-colors hover:bg-sidebar-accent",
              focusRing,
            )}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        )}
      </div>

      <nav
        aria-label="Navegação principal"
        className="relative z-10 flex-1 space-y-1 overflow-y-auto px-3 py-2"
      >
        {modulosSemGrupo.map((modulo) => (
          <LinkModulo key={modulo.path} modulo={modulo} collapsed={collapsed} onNavigate={onNavigate} />
        ))}

        {gruposComModulos.map(({ grupo, modulos }) => (
          <GrupoMenu key={grupo} grupo={grupo} modulos={modulos} collapsed={collapsed} onNavigate={onNavigate} />
        ))}
      </nav>

      <svg
        aria-hidden="true"
        viewBox="0 0 256 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-64 w-full"
      >
        <path d="M0 150 C 80 95, 170 70, 256 40 L 256 260 L 0 260 Z" className="fill-sidebar-wave" opacity="0.25" />
        <path d="M0 215 C 70 150, 160 120, 256 95 L 256 125 C 165 148, 80 180, 0 245 Z" className="fill-sidebar-primary" opacity="0.8" />
        <path d="M0 245 C 80 180, 165 148, 256 125 L 256 260 L 0 260 Z" className="fill-sidebar-wave" opacity="0.6" />
      </svg>

      {!isMobile && (
        <div className="relative z-10 p-3">
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-controls={id}
            aria-expanded={!collapsed}
            title={collapsed ? "Expandir menu" : undefined}
            className={cn(
              "flex w-full items-center gap-3 overflow-hidden rounded-md py-2 text-sm whitespace-nowrap text-sidebar-foreground transition-colors hover:bg-sidebar-accent",
              collapsed ? "justify-center" : "px-3",
              focusRing,
            )}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-5 shrink-0" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="size-5 shrink-0" aria-hidden="true" />
            )}
            <span className={cn(collapsed && "sr-only")}>
              {collapsed ? "Expandir menu" : "Recolher menu"}
            </span>
          </button>
        </div>
      )}
    </aside>
  );
}

interface LinkModuloProps {
  modulo: ModuloApp;
  collapsed: boolean;
  recuado?: boolean;
  onNavigate: () => void;
}

function LinkModulo({ modulo, collapsed, recuado = false, onNavigate }: LinkModuloProps) {
  const { path, label, icon: Icon } = modulo;

  return (
    <NavLink
      to={`/${path}`}
      onClick={onNavigate}
      title={collapsed ? label : undefined}
      className={({ isActive }) =>
        cn(
          "flex items-center gap-3 overflow-hidden rounded-lg py-2.5 text-sm font-medium whitespace-nowrap text-sidebar-foreground transition-colors",
          collapsed ? "justify-center" : recuado ? "pr-3 pl-4" : "px-3",
          isActive ? "bg-sidebar-primary font-semibold text-sidebar-foreground shadow-sm" : "hover:bg-sidebar-accent",
          focusRing,
        )
      }
    >
      <Icon className="size-5 shrink-0" aria-hidden="true" />
      <span className={cn(collapsed && "sr-only")}>{label}</span>
    </NavLink>
  );
}

interface GrupoMenuProps {
  grupo: GrupoNavegacao;
  modulos: ModuloApp[];
  collapsed: boolean;
  onNavigate: () => void;
}

function GrupoMenu({ grupo, modulos, collapsed, onNavigate }: GrupoMenuProps) {
  const { pathname } = useLocation();
  const listaId = useId();
  const [aberto, setAberto] = useState(true);
  const { label, icon: Icon } = gruposNavegacao[grupo];
  const contemAtivo = modulos.some(({ path }) => matchPath({ path: `/${path}`, end: false }, pathname));

  if (collapsed) {
    return (
      <div className="space-y-1 border-t border-sidebar-border pt-2" role="group" aria-label={label}>
        {modulos.map((modulo) => (
          <LinkModulo key={modulo.path} modulo={modulo} collapsed onNavigate={onNavigate} />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-1">
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-expanded={aberto}
        aria-controls={listaId}
        className={cn(
          "flex w-full items-center gap-3 overflow-hidden rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap text-sidebar-foreground transition-colors hover:bg-sidebar-accent",
          contemAtivo && !aberto && "bg-sidebar-primary/20 font-semibold",
          focusRing,
        )}
      >
        <Icon className="size-5 shrink-0" aria-hidden="true" />
        <span className="flex-1 text-left">{label}</span>
        <ChevronDown
          className={cn("size-4 shrink-0 transition-transform motion-reduce:transition-none", aberto && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {aberto && (
        <div id={listaId} role="group" aria-label={label} className="space-y-1">
          {modulos.map((modulo) => (
            <LinkModulo key={modulo.path} modulo={modulo} collapsed={false} recuado onNavigate={onNavigate} />
          ))}
        </div>
      )}
    </div>
  );
}
