import { Link } from "@tanstack/react-router";
import { Bell, ChevronDown, Clock3, Menu, Search, UserRound } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { INITIAL_CLIENTS, filterClientsByOffice } from "@/features/clientes/fixtures";
import { INITIAL_PROCESSES, filterProcessesByOffice } from "@/features/processos/fixtures";
import { consolidateOfficeDeadlines } from "@/features/processos/process-deadline-helpers";
import { useDemoOffice } from "@/features/shared/office-context";
import type { DemoOfficeId } from "@/features/shared/types";
import { Sidebar } from "./sidebar";

type HeaderSearchItem =
  | { readonly key: string; readonly kind: "Cliente"; readonly title: string; readonly subtitle: string; readonly haystack: string }
  | { readonly key: string; readonly kind: "Processo" | "Prazo"; readonly processId: string; readonly title: string; readonly subtitle: string; readonly haystack: string };

function buildOfficeSearchItems(officeId: DemoOfficeId): ReadonlyArray<HeaderSearchItem> {
  const clients = filterClientsByOffice(INITIAL_CLIENTS, officeId).map((client): HeaderSearchItem => ({
    key: `cli-${client.id}`,
    kind: "Cliente",
    title: client.name,
    subtitle: `${client.area} · ${client.city}`,
    haystack: `${client.name} ${client.maskedDocument} ${client.city} ${client.area}`.toLocaleLowerCase("pt-BR"),
  }));
  const processes = filterProcessesByOffice(INITIAL_PROCESSES, officeId);
  const processItems = processes.map((process): HeaderSearchItem => ({
    key: `proc-${process.id}`,
    kind: "Processo",
    processId: process.id,
    title: process.cnjNumber,
    subtitle: `${process.clientName} · ${process.subject}`,
    haystack: `${process.cnjNumber} ${process.clientName} ${process.subject} ${process.opposingParty}`.toLocaleLowerCase("pt-BR"),
  }));
  const deadlineItems = consolidateOfficeDeadlines(processes).map((item): HeaderSearchItem => ({
    key: `dl-${item.processId}-${item.deadline.id}`,
    kind: "Prazo",
    processId: item.processId,
    title: `${item.deadline.type} · ${item.deadline.dateLabel}`,
    subtitle: `${item.clientName} · ${item.cnjNumber}`,
    haystack: `${item.deadline.type} ${item.deadline.description} ${item.clientName} ${item.cnjNumber}`.toLocaleLowerCase("pt-BR"),
  }));
  return [...clients, ...processItems, ...deadlineItems];
}

export function Header(): ReactElement {
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const { officeId, office } = useDemoOffice();
  const officeItems = useMemo(() => buildOfficeSearchItems(officeId), [officeId]);
  const normalizedQuery = query.trim().toLocaleLowerCase("pt-BR");
  const matches = useMemo(
    () => (normalizedQuery.length === 0 ? [] : officeItems.filter((item) => item.haystack.includes(normalizedQuery))),
    [officeItems, normalizedQuery],
  );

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
          <Sidebar collapsed={false} onNavigate={() => { setMenuOpen(false); }} />
        </SheetContent>
      </Sheet>
      <div className="search-wrap">
        <Search size={18} />
        <Input
          aria-label="Buscar cliente, processo ou prazo"
          placeholder="Buscar cliente, processo ou prazo"
          className="min-w-0"
          value={query}
          onChange={(event) => { setQuery(event.target.value); }}
        />
        {normalizedQuery.length > 0 && (
          <div className="search-results max-h-80 overflow-y-auto">
            {matches.length === 0 ? (
              <p>Nenhum cliente, processo ou prazo encontrado neste escritório.</p>
            ) : (
              matches.slice(0, 6).map((item) => {
                const body = (
                  <>
                    <div className="flex min-w-0 items-center justify-between gap-2">
                      <strong className="min-w-0 break-words text-xs text-foreground">{item.title}</strong>
                      <small className="shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-semibold text-foreground">{item.kind}</small>
                    </div>
                    <span className="min-w-0 break-words">{item.subtitle}</span>
                  </>
                );
                if (item.kind === "Cliente") {
                  return <Link to="/clientes" key={item.key} onClick={() => { setQuery(""); }}>{body}</Link>;
                }
                return <Link to="/processos" search={{ processo: item.processId }} key={item.key} onClick={() => { setQuery(""); }}>{body}</Link>;
              })
            )}
          </div>
        )}
      </div>
      <div className="header-actions">
        <Popover>
          <PopoverTrigger asChild>
            <Button size="icon" variant="ghost" className="notification-button shrink-0" aria-label="Notificações">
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
                <p className="mt-1 text-xs text-muted-foreground">Confira as pendências do escritório.</p>
              </div>
            </div>
            <Button asChild variant="outline" className="w-full"><Link to="/">Ver prazos de hoje</Link></Button>
          </PopoverContent>
        </Popover>
        <div className="header-divider" />
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="profile-button shrink-0">
              <span className="avatar shrink-0">DA</span>
              <span className="profile-name"><strong>Dr(a). Advogado</strong><small>Administrador</small></span>
              <ChevronDown size={14} className="shrink-0" />
            </Button>
          </PopoverTrigger>
          <PopoverContent align="end" className="w-[min(18rem,calc(100vw-24px))]">
            <div className="flex items-center gap-3">
              <UserRound className="text-primary" />
              <div>
                <strong>Dr(a). Advogado</strong>
                <p className="text-xs text-muted-foreground">{`Administrador · ${office.name}`}</p>
              </div>
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </header>
  );
}
