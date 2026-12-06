import { Download, Plus } from "lucide-react";
import { useMemo, useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { downloadClientsCsv } from "@/features/clientes/client-csv";
import {
  EMPTY_CLIENT_FILTERS,
  buildClientMetrics,
  createClientFromForm,
  matchesClientFilters,
  toggleClientChecklistItem,
} from "@/features/clientes/client-helpers";
import { ClientContent } from "@/features/clientes/components/client-content";
import { ClientDetailSheet } from "@/features/clientes/components/client-detail-sheet";
import { ClientFiltersBar } from "@/features/clientes/components/client-filters";
import { ClientFormDialog } from "@/features/clientes/components/client-form-dialog";
import {
  INITIAL_CLIENTS,
  filterClientsByOffice,
  findClientById,
} from "@/features/clientes/fixtures";
import type { ClientFilters, ClientFormValues, ClientProfile } from "@/features/clientes/types";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function ClientesPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
  const [clients, setClients] = useState<ReadonlyArray<ClientProfile>>(INITIAL_CLIENTS);
  const [filters, setFilters] = useState<ClientFilters>(EMPTY_CLIENT_FILTERS);
  const [selectedClientId, setSelectedClientId] = useState<string | undefined>();
  const [formOpen, setFormOpen] = useState(false);
  const [editingClient, setEditingClient] = useState<ClientProfile | undefined>();

  const office = getDemoOfficeById(officeId);
  const officeClients = useMemo(() => filterClientsByOffice(clients, officeId), [clients, officeId]);
  const filteredClients = useMemo(
    () => officeClients.filter((client) => matchesClientFilters(client, filters)),
    [officeClients, filters],
  );
  const selectedClient =
    selectedClientId === undefined ? undefined : findClientById(officeClients, selectedClientId);
  const metrics = useMemo(() => buildClientMetrics(officeClients), [officeClients]);

  function handleSaveClient(values: ClientFormValues): void {
    if (editingClient !== undefined) {
      setClients((current) =>
        current.map((item) => (item.id === editingClient.id ? { ...item, ...values } : item)),
      );
      setFormOpen(false);
      setEditingClient(undefined);
      toast.success(`Cadastro de ${values.name} atualizado em memória.`);
      return;
    }
    const created = createClientFromForm(values, officeId, clients.length + 1);
    setClients((current) => [created, ...current]);
    setFormOpen(false);
    setSelectedClientId(created.id);
    toast.success(`Cliente ${created.name} cadastrado em memória.`);
  }

  function handleToggleDocument(clientId: string, docId: string): void {
    const targetClient = clients.find((item) => item.id === clientId);
    const targetDoc = targetClient?.documentsChecklist.find((doc) => doc.id === docId);
    setClients((current) => toggleClientChecklistItem(current, clientId, docId));
    if (targetDoc !== undefined) {
      const nextStatusLabel = targetDoc.checked ? "marcado como pendente" : "conferido";
      toast.success(`${targetDoc.label} ${nextStatusLabel} em memória.`);
      return;
    }
    toast.success("Checklist documental atualizado em memória.");
  }

  function handleExportCsv(): void {
    downloadClientsCsv(filteredClients, officeId);
    toast.success(`${filteredClients.length} cliente(s) exportado(s) em CSV (simulação local).`);
  }

  return (
    <div className="pb-12">
      <PageHeader
        title="Clientes"
        subtitle={`${office.name} · ${office.city} · Carteira demonstrativa`}
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              variant="outline"
              disabled={filteredClients.length === 0}
              onClick={handleExportCsv}
              className="min-h-9 w-full min-w-0 sm:w-auto"
            >
              <Download size={15} className="shrink-0" />
              <span>Exportar CSV (fictício)</span>
            </Button>
            <Button
              type="button"
              onClick={() => { setEditingClient(undefined); setFormOpen(true); }}
              className="min-h-9 w-full min-w-0 sm:w-auto"
            >
              <Plus size={15} className="shrink-0" />
              <span>Novo cliente</span>
            </Button>
          </div>
        }
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOffice) => { setOfficeId(nextOffice); setSelectedClientId(undefined); }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <ClientFiltersBar
        filters={filters}
        onFiltersChange={setFilters}
        onReset={() => { setFilters(EMPTY_CLIENT_FILTERS); }}
      />
      <ClientContent
        viewState={viewState}
        clients={filteredClients}
        onResetViewState={() => { setViewState("normal"); }}
        onClearFilters={() => { setFilters(EMPTY_CLIENT_FILTERS); }}
        onSelectClient={(client) => { setSelectedClientId(client.id); }}
        onEditClient={(client) => { setEditingClient(client); setFormOpen(true); }}
      />
      <ClientDetailSheet
        client={selectedClient}
        onClose={() => { setSelectedClientId(undefined); }}
        onEdit={(client) => { setEditingClient(client); setFormOpen(true); }}
        onToggleDocument={handleToggleDocument}
      />
      <ClientFormDialog
        open={formOpen}
        editingClient={editingClient}
        onOpenChange={setFormOpen}
        onSubmit={handleSaveClient}
      />
    </div>
  );
}
