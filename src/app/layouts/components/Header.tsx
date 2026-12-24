import type { Ref } from "react";
import { Menu } from "lucide-react";

interface HeaderProps {
  title: string;
  subtitle?: string;
  sidebarId: string;
  showMenuButton: boolean;
  menuOpen: boolean;
  menuButtonRef: Ref<HTMLButtonElement>;
  acoesRef: Ref<HTMLDivElement>;
  onOpenMenu: () => void;
}

export function Header({
  title,
  subtitle,
  sidebarId,
  showMenuButton,
  menuOpen,
  menuButtonRef,
  acoesRef,
  onOpenMenu,
}: HeaderProps) {
  return (
    <header className="bg-highlight-gradient flex flex-wrap items-center gap-x-6 gap-y-3 rounded-xl px-4 py-4 text-highlight-foreground shadow-sm sm:px-6">
      {showMenuButton && (
        <button
          ref={menuButtonRef}
          type="button"
          onClick={onOpenMenu}
          aria-label="Abrir menu"
          aria-controls={sidebarId}
          aria-expanded={menuOpen}
          className="-ml-1 shrink-0 rounded-md p-2 transition-colors hover:bg-highlight-foreground/10 focus-visible:outline-2 focus-visible:outline-secondary"
        >
          <Menu className="size-6" aria-hidden="true" />
        </button>
      )}

      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-wide uppercase">
          Brasmoto
        </p>
        <h1 className="truncate text-xl font-bold text-secondary sm:text-2xl">
          {title}
        </h1>
        {subtitle && <p className="text-sm">{subtitle}</p>}
      </div>

      <div ref={acoesRef} className="w-full empty:hidden xl:w-auto" />
    </header>
  );
}
