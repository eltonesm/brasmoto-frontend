import { useEffect, useRef } from "react";
import { NavLink } from "react-router";
import { PanelLeftClose, PanelLeftOpen, X } from "lucide-react";

import { appModules } from "@/app/routes/modules";
import logo from "@/assets/brand/brasmoto-logo.webp";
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
        "bg-navigation-gradient z-40 flex h-dvh shrink-0 flex-col overflow-hidden text-sidebar-foreground transition-[width,translate] duration-300 ease-in-out motion-reduce:transition-none",
        isMobile ? "fixed inset-y-0 left-0 w-72 max-w-[85vw]" : "sticky top-0",
        isMobile && !open && "-translate-x-full",
        !isMobile && (collapsed ? "w-20" : "w-64"),
      )}
    >
      <div className={cn("flex items-start gap-2 p-4", collapsed && "px-3")}>
        <div className="min-w-0 flex-1 space-y-3">
          <div className="rounded-lg bg-white p-2">
            {collapsed ? (
              <img
                src={`${import.meta.env.BASE_URL}brasmoto-icon.svg`}
                alt="Brasmoto"
                className="mx-auto w-10"
              />
            ) : (
              <img src={logo} alt="Brasmoto" className="mx-auto h-12 w-auto" />
            )}
          </div>

          {!collapsed && (
            <p className="truncate text-xs font-medium tracking-wide text-sidebar-foreground/80 uppercase">
              Central de monitoramento
            </p>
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
        className="flex-1 space-y-1 overflow-y-auto px-3 py-2"
      >
        {appModules.map(({ path, label, icon: Icon }) => (
          <NavLink
            key={path}
            to={`/${path}`}
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 overflow-hidden rounded-md border-l-4 py-2 text-sm font-medium whitespace-nowrap text-sidebar-foreground transition-colors",
                collapsed ? "justify-center" : "px-3",
                isActive
                  ? "border-sidebar-primary bg-sidebar-primary/20 font-semibold"
                  : "border-transparent hover:bg-sidebar-accent",
                focusRing,
              )
            }
          >
            <Icon className="size-5 shrink-0" aria-hidden="true" />
            <span className={cn(collapsed && "sr-only")}>{label}</span>
          </NavLink>
        ))}
      </nav>

      {!isMobile && (
        <div className="border-t border-sidebar-border p-3">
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
