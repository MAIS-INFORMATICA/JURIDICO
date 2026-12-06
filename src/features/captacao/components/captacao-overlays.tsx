import type { Dispatch, ReactElement, SetStateAction } from "react";
import { toast } from "sonner";
import { LeadDetailSheet } from "@/features/captacao/components/lead-detail-sheet";
import { LeadFormDialog } from "@/features/captacao/components/lead-form-dialog";
import {
  addLeadChecklistItemInMemory,
  addLeadNoteInMemory,
  advanceLeadInMemory,
  setLeadStageInMemory,
  toggleLeadChecklistInMemory,
} from "@/features/captacao/lead-mutations";
import {
  archiveLeadInMemory,
  buildDuplicatedLeadInMemory,
  convertLeadToClientInMemory,
} from "@/features/captacao/lead-quick-actions";
import {
  applyMissingChecklistInMemory,
  applyTriageSuggestionInMemory,
} from "@/features/captacao/triage-mutations";
import { findDuplicateCandidates } from "@/features/captacao/triage-rules";
import type { LeadCaptacao, LeadFormValues } from "@/features/captacao/types";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export interface CaptacaoOverlaysProps {
  readonly officeId: DemoOfficeId;
  readonly officeLeads: ReadonlyArray<LeadCaptacao>;
  readonly selectedLead: LeadCaptacao | undefined;
  readonly editingLead: LeadCaptacao | undefined;
  readonly isDialogOpen: boolean;
  readonly defaultResponsible: string;
  readonly defaultArea: AreaJuridica;
  readonly setLeads: Dispatch<SetStateAction<ReadonlyArray<LeadCaptacao>>>;
  readonly onSelectLeadId: (leadId: string | null) => void;
  readonly onCloseDetail: () => void;
  readonly onEditLead: (lead: LeadCaptacao) => void;
  readonly onDialogOpenChange: (open: boolean) => void;
  readonly onSaveLead: (values: LeadFormValues, editingLeadId: string | null) => void;
}

export function CaptacaoOverlays({
  officeId,
  officeLeads,
  selectedLead,
  editingLead,
  isDialogOpen,
  defaultResponsible,
  defaultArea,
  setLeads,
  onSelectLeadId,
  onCloseDetail,
  onEditLead,
  onDialogOpenChange,
  onSaveLead,
}: CaptacaoOverlaysProps): ReactElement {
  const duplicateCandidates =
    selectedLead === undefined ? [] : findDuplicateCandidates(selectedLead, officeLeads);

  return (
    <>
      <LeadDetailSheet
        lead={selectedLead}
        open={selectedLead !== undefined}
        duplicateCandidates={duplicateCandidates}
        onOpenChange={(open) => {
          if (!open) {
            onCloseDetail();
          }
        }}
        onSelectLeadId={(leadId) => {
          onSelectLeadId(leadId);
        }}
        onAdvanceStage={(leadId) => {
          setLeads((current) => advanceLeadInMemory(current, leadId));
        }}
        onSelectStage={(leadId, stage) => {
          setLeads((current) => setLeadStageInMemory(current, leadId, stage));
        }}
        onToggleChecklist={(leadId, itemId) => {
          setLeads((current) => toggleLeadChecklistInMemory(current, leadId, itemId));
        }}
        onAddChecklistItem={(leadId, label) => {
          setLeads((current) => addLeadChecklistItemInMemory(current, leadId, label));
        }}
        onApplyTriageSuggestion={(leadId, suggestion) => {
          setLeads((current) =>
            applyTriageSuggestionInMemory(current, leadId, suggestion, defaultResponsible),
          );
          toast.success("Sugestão de triagem confirmada manualmente.");
        }}
        onApplyMissingChecklist={(leadId, labels) => {
          setLeads((current) =>
            applyMissingChecklistInMemory(current, leadId, labels, defaultResponsible),
          );
          toast.success("Itens padrão adicionados ao checklist da triagem.");
        }}
        onAddNote={(leadId, text, author) => {
          setLeads((current) => addLeadNoteInMemory(current, leadId, text, author));
        }}
        onEditLead={onEditLead}
        onConvertToClient={(lead) => {
          if (lead.convertedClientId !== undefined || lead.stage === "Convertido") {
            toast.info(
              `Captação "${lead.name}" já convertida (${lead.convertedClientId ?? "simulação"}).`,
            );
            return;
          }
          setLeads((current) => convertLeadToClientInMemory(current, lead.id));
          toast.success(
            `${lead.name} convertido em cliente (simulação em memória, sem persistência).`,
          );
        }}
        onDuplicateLead={(lead) => {
          const duplicatedLead = buildDuplicatedLeadInMemory(lead);
          setLeads((current) => [duplicatedLead, ...current]);
          onSelectLeadId(duplicatedLead.id);
          toast.success(`Cópia "${duplicatedLead.name}" criada em memória para edição.`);
        }}
        onArchiveLead={(lead) => {
          setLeads((current) => archiveLeadInMemory(current, lead.id));
          onCloseDetail();
          toast.info(`Captação "${lead.name}" arquivada da lista ativa em memória.`);
        }}
      />
      <LeadFormDialog
        open={isDialogOpen}
        officeId={officeId}
        officeLeads={officeLeads}
        editingLead={editingLead}
        defaultResponsible={defaultResponsible}
        defaultArea={defaultArea}
        onOpenChange={onDialogOpenChange}
        onSaveLead={onSaveLead}
      />
    </>
  );
}
