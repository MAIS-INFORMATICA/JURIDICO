<<<<<<< HEAD
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { CaptacaoContent } from "@/features/captacao/components/captacao-content";
import { CaptacaoHeaderActions } from "@/features/captacao/components/captacao-header-actions";
import { CaptacaoOverlays } from "@/features/captacao/components/captacao-overlays";
import { LeadFilters } from "@/features/captacao/components/lead-filters";
import { DEFAULT_CAPTACAO_FILTERS } from "@/features/captacao/constants";
import { exportCaptacaoLeadsCsv } from "@/features/captacao/csv-export";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";
import {
  advanceLeadInMemory,
  createLeadInMemory,
  updateLeadInMemory,
} from "@/features/captacao/lead-mutations";
import type {
  CaptacaoFilters,
  CaptacaoViewMode,
  LeadCaptacao,
  LeadFormValues,
} from "@/features/captacao/types";
import { buildCaptacaoMetrics, filterCaptacaoLeads } from "@/features/captacao/utils";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
=======
import { UserRoundPlus } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { LeadBoard } from "@/features/captacao/components/lead-board";
import { LeadDetailSheet } from "@/features/captacao/components/lead-detail-sheet";
import { LeadFilters } from "@/features/captacao/components/lead-filters";
import { LeadFormDialog } from "@/features/captacao/components/lead-form-dialog";
import { INITIAL_CAPTACAO_LEADS } from "@/features/captacao/fixtures";
import type { CaptacaoFilters, LeadCaptacao, NewLeadInput } from "@/features/captacao/types";
import { DEFAULT_CAPTACAO_FILTERS } from "@/features/captacao/constants";
import {
  advanceLeadInMemory,
  buildCaptacaoMetrics,
  createLeadInMemory,
  filterCaptacaoLeads,
  toggleLeadChecklistInMemory,
} from "@/features/captacao/utils";
import { DemoBanner } from "@/features/shared/components/demo-banner";
import { MetricStrip } from "@/features/shared/components/metric-strip";
import { PageHeader } from "@/features/shared/components/page-header";
import { ScreenState } from "@/features/shared/components/screen-state";
>>>>>>> feat/estrutura-e-telas-front
import { DEFAULT_DEMO_OFFICE_ID, getDemoOfficeById } from "@/features/shared/office-demo";
import type { DemoOfficeId, ScreenViewState } from "@/features/shared/types";

export function CaptacaoPage(): ReactElement {
  const [officeId, setOfficeId] = useState<DemoOfficeId>(DEFAULT_DEMO_OFFICE_ID);
  const [viewState, setViewState] = useState<ScreenViewState>("normal");
<<<<<<< HEAD
  const [viewMode, setViewMode] = useState<CaptacaoViewMode>("board");
  const [leads, setLeads] = useState<ReadonlyArray<LeadCaptacao>>(INITIAL_CAPTACAO_LEADS);
  const [filters, setFilters] = useState<CaptacaoFilters>(DEFAULT_CAPTACAO_FILTERS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [editingLeadId, setEditingLeadId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
  const defaultResponsible =
    office.primaryArea === "Direito bancário" ? "Dra. Camila Duarte" : "Dr. Lucas Andrade";
=======
  const [leads, setLeads] = useState<ReadonlyArray<LeadCaptacao>>(INITIAL_CAPTACAO_LEADS);
  const [filters, setFilters] = useState<CaptacaoFilters>(DEFAULT_CAPTACAO_FILTERS);
  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const office = getDemoOfficeById(officeId);
>>>>>>> feat/estrutura-e-telas-front
  const officeLeads = leads.filter((lead) => lead.officeId === officeId);
  const filteredLeads = filterCaptacaoLeads(leads, officeId, filters);
  const selectedLead =
    selectedLeadId === null ? undefined : officeLeads.find((lead) => lead.id === selectedLeadId);
<<<<<<< HEAD
  const editingLead =
    editingLeadId === null ? undefined : officeLeads.find((lead) => lead.id === editingLeadId);
  const metrics = buildCaptacaoMetrics(officeLeads);

  function handleSaveLead(values: LeadFormValues, targetId: string | null): void {
    if (targetId === null) {
      setLeads((current) => [createLeadInMemory(officeId, values), ...current]);
    } else {
      setLeads((current) => updateLeadInMemory(current, targetId, values));
    }
    setViewState("normal");
    setEditingLeadId(null);
=======
  const metrics = buildCaptacaoMetrics(officeLeads);
  const effectiveState: ScreenViewState =
    viewState === "normal" && filteredLeads.length === 0 ? "empty" : viewState;

  function handleCreateLead(input: NewLeadInput): void {
    const newLead = createLeadInMemory(officeId, office.primaryArea, input);
    setLeads((current) => [newLead, ...current]);
    setViewState("normal");
>>>>>>> feat/estrutura-e-telas-front
  }

  return (
    <div className="space-y-2">
      <PageHeader
        title="Captação"
        subtitle={`Funil demonstrativo de triagem inicial — ${office.name}`}
        actions={
<<<<<<< HEAD
          <CaptacaoHeaderActions
            canExport={filteredLeads.length > 0}
            onExportCsv={() => {
              exportCaptacaoLeadsCsv(filteredLeads, office.name);
              toast.success(`CSV fictício exportado (${filteredLeads.length} captações).`);
            }}
            onNewLead={() => {
              setEditingLeadId(null);
              setIsDialogOpen(true);
            }}
          />
=======
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setIsDialogOpen(true);
            }}
          >
            <UserRoundPlus size={15} />
            Nova captação
          </Button>
>>>>>>> feat/estrutura-e-telas-front
        }
      />
      <DemoBanner
        officeId={officeId}
        onOfficeChange={(nextOfficeId) => {
          setOfficeId(nextOfficeId);
          setSelectedLeadId(null);
<<<<<<< HEAD
          setEditingLeadId(null);
=======
>>>>>>> feat/estrutura-e-telas-front
        }}
        viewState={viewState}
        onViewStateChange={setViewState}
      />
      <MetricStrip items={metrics} />
      <LeadFilters
        filters={filters}
        onChange={setFilters}
        onReset={() => {
          setFilters(DEFAULT_CAPTACAO_FILTERS);
        }}
      />
<<<<<<< HEAD
      <CaptacaoContent
        viewMode={viewMode}
        viewState={viewState}
        leads={filteredLeads}
        onViewModeChange={setViewMode}
        onSelectLead={(lead) => {
          setSelectedLeadId(lead.id);
=======
      {effectiveState === "normal" ? (
        <LeadBoard
          leads={filteredLeads}
          onSelectLead={(lead) => {
            setSelectedLeadId(lead.id);
          }}
          onAdvanceStage={(leadId) => {
            setLeads((current) => advanceLeadInMemory(current, leadId));
          }}
        />
      ) : (
        <ScreenState
          state={effectiveState}
          emptyTitle="Nenhuma captação encontrada"
          emptyDescription="Nenhum lead fictício corresponde aos filtros atuais neste escritório demonstrativo."
          emptyActionLabel="Limpar filtros"
          onEmptyAction={() => {
            setFilters(DEFAULT_CAPTACAO_FILTERS);
            setViewState("normal");
          }}
          onRetry={() => {
            setViewState("normal");
          }}
        />
      )}
      <LeadDetailSheet
        lead={selectedLead}
        open={selectedLead !== undefined}
        onOpenChange={(open) => {
          if (!open) {
            setSelectedLeadId(null);
          }
>>>>>>> feat/estrutura-e-telas-front
        }}
        onAdvanceStage={(leadId) => {
          setLeads((current) => advanceLeadInMemory(current, leadId));
        }}
<<<<<<< HEAD
        onEmptyAction={() => {
          setFilters(DEFAULT_CAPTACAO_FILTERS);
          setViewState("normal");
        }}
        onRetry={() => {
          setViewState("normal");
        }}
      />
      <CaptacaoOverlays
        selectedLead={selectedLead}
        editingLead={editingLead}
        isDialogOpen={isDialogOpen}
        defaultResponsible={defaultResponsible}
        defaultArea={office.primaryArea}
        setLeads={setLeads}
        onSelectLeadId={setSelectedLeadId}
        onCloseDetail={() => {
          setSelectedLeadId(null);
        }}
        onEditLead={(lead) => {
          setEditingLeadId(lead.id);
          setIsDialogOpen(true);
        }}
        onDialogOpenChange={(open) => {
          setIsDialogOpen(open);
          if (!open) {
            setEditingLeadId(null);
          }
        }}
        onSaveLead={handleSaveLead}
=======
        onToggleChecklist={(leadId, itemId) => {
          setLeads((current) => toggleLeadChecklistInMemory(current, leadId, itemId));
        }}
      />
      <LeadFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onCreateLead={handleCreateLead}
>>>>>>> feat/estrutura-e-telas-front
      />
    </div>
  );
}
