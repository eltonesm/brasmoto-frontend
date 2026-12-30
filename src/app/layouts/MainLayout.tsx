import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Outlet, matchPath, useLocation } from "react-router";

import { Header } from "@/app/layouts/components/Header";
import { Marca } from "@/app/layouts/components/Marca";
import { ModuleErrorBoundary } from "@/app/layouts/components/ModuleErrorBoundary";
import { Sidebar } from "@/app/layouts/components/Sidebar";
import { larguraSidebar } from "@/app/layouts/dimensoesSidebar";
import { ProvedorAcoesDoCabecalho } from "@/shared/components/layout/AcoesDoCabecalho";
import { appModules } from "@/app/routes/modules";
import { PageLoader } from "@/shared/components/common/PageLoader";
import { useMediaQuery } from "@/shared/hooks/useMediaQuery";
import { cn } from "@/shared/utils/utils";

const SIDEBAR_ID = "app-sidebar";

export function MainLayout() {
  const { pathname } = useLocation();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isTablet = useMediaQuery("(max-width: 1023px)");
  const [collapsedPreference, setCollapsedPreference] = useState<
    boolean | null
  >(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [destinoAcoes, setDestinoAcoes] = useState<HTMLDivElement | null>(null);

  const collapsed = !isMobile && (collapsedPreference ?? isTablet);
  const drawerVisible = isMobile && drawerOpen;

  const currentModule = appModules.find(({ path }) =>
    matchPath({ path: `/${path}`, end: false }, pathname),
  );

  const closeDrawer = useCallback(() => {
    flushSync(() => setDrawerOpen(false));
    menuButtonRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!drawerVisible) {
      return;
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeDrawer();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [drawerVisible, closeDrawer]);

  return (
    <div className="flex h-dvh flex-col gap-4 overflow-hidden bg-muted p-4 text-foreground">
      <div inert={drawerVisible} className="flex gap-4">
        {!isMobile && (
          <Marca
            compacta={collapsed}
            className={cn(
              "shrink-0 transition-[width] duration-300 ease-in-out motion-reduce:transition-none",
              larguraSidebar[collapsed ? "recolhida" : "expandida"],
            )}
          />
        )}
        <div className="min-w-0 flex-1">
          <Header
            title={currentModule?.label ?? "Página não encontrada"}
            subtitle={currentModule?.subtitle}
            sidebarId={SIDEBAR_ID}
            showMenuButton={isMobile}
            menuOpen={drawerVisible}
            menuButtonRef={menuButtonRef}
            acoesRef={setDestinoAcoes}
            onOpenMenu={() => setDrawerOpen(true)}
          />
        </div>
      </div>

      <div className="flex min-h-0 flex-1 gap-4">
        <Sidebar
          id={SIDEBAR_ID}
          collapsed={collapsed}
          isMobile={isMobile}
          open={drawerVisible}
          onClose={closeDrawer}
          onNavigate={() => setDrawerOpen(false)}
          onToggleCollapse={() => setCollapsedPreference(!collapsed)}
        />

        {isMobile && (
          <div
            aria-hidden="true"
            onClick={closeDrawer}
            className={cn(
              "fixed inset-0 z-30 bg-secondary/60 transition-opacity duration-300 motion-reduce:transition-none",
              drawerVisible ? "opacity-100" : "pointer-events-none opacity-0",
            )}
          />
        )}

        <main inert={drawerVisible} className="min-w-0 flex-1 overflow-y-auto">
          <ModuleErrorBoundary key={currentModule?.path ?? "app"}>
            <Suspense fallback={<PageLoader />}>
              <ProvedorAcoesDoCabecalho destino={destinoAcoes}>
                <Outlet />
              </ProvedorAcoesDoCabecalho>
            </Suspense>
          </ModuleErrorBoundary>
        </main>
      </div>
    </div>
  );
}
