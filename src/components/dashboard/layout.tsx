import { useState } from "react";
import type { ReactElement, ReactNode } from "react";
import { Header } from "./header";
import { Sidebar } from "./sidebar";

export function DashboardLayout({ children }: Readonly<{ children: ReactNode }>): ReactElement {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <aside className="desktop-sidebar">
        <Sidebar
          collapsed={collapsed}
          onToggle={() => {
            setCollapsed(!collapsed);
          }}
        />
      </aside>
      <div className="app-body">
        <Header />
        <main className="main-content">{children}</main>
        <footer className="page-footer">
          <span>
            JurisFlow <span className="footer-dot">·</span> Gestão jurídica com clareza.
          </span>
          <span>Organização para o que realmente importa.</span>
        </footer>
      </div>
    </div>
  );
}
