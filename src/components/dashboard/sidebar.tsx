import { Link, useRouterState } from "@tanstack/react-router";
import {
  ArrowLeftToLine,
  ArrowRightToLine,
  BookOpen,
  FileSearch,
  FolderOpen,
  Handshake,
  House,
  Landmark,
  Scale,
  ShieldCheck,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";

const items = [
  { title: "Início", to: "/", icon: House },
  { title: "Captação", to: "/captacao", icon: UserRoundPlus },
  { title: "Análise de Contratos", to: "/analise-contratos", icon: FileSearch },
  { title: "Análise Previdenciária", to: "/analise-previdenciaria", icon: ShieldCheck },
  { title: "Conciliação", to: "/conciliacao", icon: Handshake },
  { title: "Processos", to: "/processos", icon: FolderOpen },
  { title: "Clientes", to: "/clientes", icon: UsersRound },
  { title: "Precedentes STJ", to: "/precedentes", icon: BookOpen },
];

export function Sidebar({
  collapsed,
  onToggle,
  onNavigate,
}: Readonly<{ collapsed: boolean; onToggle?: () => void; onNavigate?: () => void }>): ReactElement {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  return (
    <div className={`sidebar-inner ${collapsed ? "is-collapsed" : ""}`}>
      <Link to="/" className="brand min-w-0" aria-label="JurisFlow — Início">
        <span className="brand-icon">
          <Scale size={25} strokeWidth={1.7} />
        </span>
        {!collapsed && (
          <span className="min-w-0 truncate">
            Juris<span className="text-gold">Flow</span>
            <small>GESTÃO JURÍDICA</small>
          </span>
        )}
      </Link>
      <div className="sidebar-rule" />
      {!collapsed && <p className="nav-label">ESCRITÓRIO</p>}
      <nav aria-label="Menu principal" className="sidebar-nav">
        {items.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            onClick={onNavigate}
            title={collapsed ? item.title : undefined}
            className={`nav-item ${pathname === item.to ? "active" : ""}`}
          >
            <item.icon size={19} strokeWidth={1.7} className="shrink-0" />
            {!collapsed && <span className="min-w-0 truncate">{item.title}</span>}
            {pathname === item.to && !collapsed && <span className="active-dot shrink-0" />}
          </Link>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {!collapsed && (
          <div className="office-label min-w-0">
            <Landmark size={19} className="shrink-0" />
            <div className="min-w-0">
              <strong className="truncate">Meu escritório</strong>
              <small className="truncate">Seu trabalho, bem organizado.</small>
            </div>
          </div>
        )}
        {onToggle !== undefined && (
          <Button
            variant="ghost"
            className="collapse-button"
            onClick={onToggle}
            aria-label={collapsed ? "Expandir menu" : "Recolher menu"}
            title={collapsed ? "Expandir menu" : "Recolher menu"}
          >
            {collapsed ? (
              <ArrowRightToLine />
            ) : (
              <>
                <ArrowLeftToLine />
                <span>Recolher menu</span>
              </>
            )}
          </Button>
        )}
        {!collapsed && (
          <div className="sidebar-footer">
            <span className="status-dot" />
            Tudo em dia com seu sistema<span>v1.0</span>
          </div>
        )}
      </div>
    </div>
  );
}
