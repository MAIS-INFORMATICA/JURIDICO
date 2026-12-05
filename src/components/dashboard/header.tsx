import { Link } from "@tanstack/react-router";
import { Bell, ChevronDown, Menu, Search, Clock3, UserRound } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { deadlines } from "@/data/dashboard";
import { Sidebar } from "./sidebar";

export function Header(): ReactElement {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const matches =
    query.trim().length > 0
      ? deadlines.filter((item) =>
          `${item.client} ${item.process}`
            .toLocaleLowerCase("pt-BR")
            .includes(query.toLocaleLowerCase("pt-BR")),
        )
      : [];
  return (
    <header className="app-header">
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="mobile-menu" aria-label="Abrir menu">
            <Menu />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="mobile-sidebar">
          <SheetTitle className="sr-only">Menu JurisFlow</SheetTitle>
          <Sidebar
            collapsed={false}
            onNavigate={() => {
              setMenuOpen(false);
            }}
          />
        </SheetContent>
      </Sheet>
      <div className="search-wrap">
        <Search size={18} />
        <Input
          aria-label="Buscar processo ou cliente"
          placeholder="Buscar processo ou cliente"
          className="min-w-0"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
          }}
        />
        {query.trim().length > 0 && (
          <div className="search-results">
            {matches.length === 0 ? (
              <p>Nenhum processo ou cliente encontrado.</p>
            ) : (
              matches.slice(0, 5).map((item) => (
                <Link
                  to="/processos"
                  key={item.id}
                  onClick={() => {
                    setQuery("");
                  }}
                >
                  <strong className="break-words">{item.client}</strong>
                  <span className="break-words">{item.process}</span>
                </Link>
              ))
            )}
          </div>
        )}
      </div>
      <div className="header-actions">
        <Popover>
          <PopoverTrigger asChild>
            <Button
              size="icon"
              variant="ghost"
              className="notification-button shrink-0"
              aria-label="Notificações"
            >
              <Bell size={20} />
              <span className="notification-dot" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[min(18rem,calc(100vw-24px))]">
            <h3 className="font-semibold">Notificações</h3>
            <div className="notification-content">
              <Clock3 size={19} className="text-danger" />
              <div>
                <strong>3 prazos fatais hoje</strong>
                <p className="text-muted-foreground text-xs mt-1">
                  Confira as pendências do escritório.
                </p>
              </div>
            </div>
            <Button asChild variant="outline" className="w-full">
              <Link to="/">Ver prazos de hoje</Link>
            </Button>
          </PopoverContent>
        </Popover>
        <div className="header-divider" />
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="profile-button shrink-0">
              <span className="avatar shrink-0">DA</span>
              <span className="profile-name">
                <strong>Dr(a). Advogado</strong>
                <small>Administrador</small>
              </span>
              <ChevronDown size={14} className="shrink-0" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[min(18rem,calc(100vw-24px))]">
            <div className="flex items-center gap-3">
              <UserRound className="text-primary" />
              <div>
                <strong>Dr(a). Advogado</strong>
                <p className="text-xs text-muted-foreground">Administrador · Meu escritório</p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
