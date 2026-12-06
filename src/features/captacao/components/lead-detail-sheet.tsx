import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { LeadDetailActions } from "@/features/captacao/components/lead-detail-actions";
import { LeadDetailChecklist } from "@/features/captacao/components/lead-detail-checklist";
import { LeadDetailInfo } from "@/features/captacao/components/lead-detail-info";
import { LeadDetailNotes } from "@/features/captacao/components/lead-detail-notes";
import { LeadDuplicateAlert } from "@/features/captacao/components/lead-duplicate-alert";
import { LeadStageSelect } from "@/features/captacao/components/lead-stage-select";
import { LeadTriageAssistant } from "@/features/captacao/components/lead-triage-assistant";
import type {
  CaptacaoEtapa,
  DuplicateCandidate,
  LeadCaptacao,
  TriageSuggestion,
} from "@/features/captacao/types";

export interface LeadDetailSheetProps {
  readonly lead: LeadCaptacao | undefined;
  readonly open: boolean;
  readonly duplicateCandidates: ReadonlyArray<DuplicateCandidate>;
  readonly onOpenChange: (open: boolean) => void;
  readonly onSelectLeadId: (leadId: string) => void;
  readonly onAdvanceStage: (leadId: string) => void;
  readonly onSelectStage: (leadId: string, stage: CaptacaoEtapa) => void;
  readonly onToggleChecklist: (leadId: string, itemId: string) => void;
  readonly onAddChecklistItem: (leadId: string, label: string) => void;
  readonly onApplyTriageSuggestion: (leadId: string, suggestion: TriageSuggestion) => void;
  readonly onApplyMissingChecklist: (leadId: string, labels: ReadonlyArray<string>) => void;
  readonly onAddNote: (leadId: string, text: string, author: string) => void;
  readonly onEditLead: (lead: LeadCaptacao) => void;
  readonly onConvertToClient: (lead: LeadCaptacao) => void;
  readonly onDuplicateLead: (lead: LeadCaptacao) => void;
  readonly onArchiveLead: (lead: LeadCaptacao) => void;
}

export function LeadDetailSheet({
  lead,
  open,
  duplicateCandidates,
  onOpenChange,
  onSelectLeadId,
  onAdvanceStage,
  onSelectStage,
  onToggleChecklist,
  onAddChecklistItem,
  onApplyTriageSuggestion,
  onApplyMissingChecklist,
  onAddNote,
  onEditLead,
  onConvertToClient,
  onDuplicateLead,
  onArchiveLead,
}: LeadDetailSheetProps): ReactElement {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="max-h-[100dvh] w-[calc(100vw-1rem)] overflow-y-auto p-4 sm:w-full sm:max-w-lg sm:p-6">
        {lead !== undefined && (
          <>
            <SheetHeader className="pr-6 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{lead.stage}</Badge>
                <Badge variant={lead.urgency === "Alta" ? "destructive" : "default"}>
                  {`Urgência ${lead.urgency}`}
                </Badge>
                <Badge variant="outline">{lead.channel}</Badge>
              </div>
              <SheetTitle className="mt-1 break-words">{lead.name}</SheetTitle>
              <SheetDescription className="break-words">{lead.subject}</SheetDescription>
            </SheetHeader>

            <div className="mt-5 min-w-0 space-y-5 text-sm">
              <LeadDuplicateAlert
                candidates={duplicateCandidates}
                onInspectLead={onSelectLeadId}
              />
              <LeadStageSelect
                leadId={lead.id}
                stage={lead.stage}
                onSelectStage={onSelectStage}
              />
              <LeadTriageAssistant
                lead={lead}
                onApplySuggestion={onApplyTriageSuggestion}
                onApplyMissingChecklist={onApplyMissingChecklist}
              />
              <LeadDetailInfo lead={lead} />
              <LeadDetailChecklist
                leadId={lead.id}
                checklist={lead.checklist}
                onToggleChecklist={onToggleChecklist}
                onAddChecklistItem={onAddChecklistItem}
              />
              <LeadDetailNotes
                key={lead.id}
                leadId={lead.id}
                defaultAuthor={lead.responsible}
                notesHistory={lead.notesHistory}
                onAddNote={onAddNote}
              />
              <LeadDetailActions
                lead={lead}
                onEditLead={onEditLead}
                onAdvanceStage={onAdvanceStage}
                onConvertToClient={onConvertToClient}
                onDuplicateLead={onDuplicateLead}
                onArchiveLead={onArchiveLead}
              />
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
