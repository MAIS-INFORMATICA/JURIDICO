import { Users } from "lucide-react";
import type { ReactElement } from "react";
import { ClientList } from "@/features/clientes/components/client-list";
import type { ClientProfile } from "@/features/clientes/types";
import { ScreenState } from "@/features/shared/components/screen-state";
import type { ScreenViewState } from "@/features/shared/types";

export interface ClientContentProps {
  readonly viewState: ScreenViewState;
  readonly clients: ReadonlyArray<ClientProfile>;
  readonly onResetViewState: () => void;
  readonly onClearFilters: () => void;
  readonly onSelectClient: (client: ClientProfile) => void;
  readonly onEditClient: (client: ClientProfile) => void;
}

export function ClientContent({
  viewState,
  clients,
  onResetViewState,
  onClearFilters,
  onSelectClient,
  onEditClient,
}: ClientContentProps): ReactElement {
  if (viewState !== "normal") {
    return (
      <ScreenState
        state={viewState}
        emptyActionLabel="Voltar para visão normal"
        onEmptyAction={onResetViewState}
        onRetry={onResetViewState}
      />
    );
  }
  if (clients.length === 0) {
    return (
      <ScreenState
        state="empty"
        emptyIcon={<Users size={20} />}
        emptyTitle="Nenhum cliente encontrado para os filtros aplicados"
        emptyDescription="Limpe a busca ou altere os filtros de área e status."
        emptyActionLabel="Limpar filtros"
        onEmptyAction={onClearFilters}
      />
    );
  }
  return (
    <ClientList
      clients={clients}
      onSelectClient={onSelectClient}
      onEditClient={onEditClient}
    />
  );
}
