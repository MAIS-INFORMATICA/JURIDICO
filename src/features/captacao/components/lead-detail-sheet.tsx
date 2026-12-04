import { Link } from "@tanstack/react-router";
import { ArrowRight, Pencil, UsersRound } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { LeadDetailChecklist } from "@/features/captacao/components/lead-detail-checklist";
import { LeadDetailInfo } from "@/features/captacao/components/lead-detail-info";
import { LeadDetailNotes } from "@/features/captacao/components/lead-detail-notes";
import { LeadStageSelect } from "@/features/captacao/components/lead-stage-select";
import type { CaptacaoEtapa, LeadCaptacao } from "@/features/captacao/types";
import { getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadDetailSheetProps {
  readonly lead: LeadCaptacao | undefined;
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdvanceStage: (leadId: string) => void;
  readonly onSelectStage: (leadId: string, stage: CaptacaoEtapa) => void;
  readonly onToggleChecklist: (leadId: string, itemId: string) => void;
  readonly onAddChecklistItem: (leadId: string, label: string) => void;
  readonly onAddNote: (leadId: string, text: string, author: string) => void;
  readonly onEditLead: (lead: LeadCaptacao) => void;
}

export function LeadDetailSheet({
  lead,
  open,
  onOpenChange,
  onAdvanceStage,
  onSelectStage,
  onToggleChecklist,
  onAddChecklistItem,
  onAddNote,
  onEditLead,
}: LeadDetailSheetProps): ReactElement {
  const nextStage = lead === undefined ? null : getNextCaptacaoStage(lead.stage);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="overflow-y-auto sm:max-w-lg">
        {lead !== undefined && (
          <>
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary">{lead.stage}</Badge>
                <Badge variant={lead.urgency === "Alta" ? "destructive" : "default"}>
                  {`Urgência ${lead.urgency}`}
                </Badge>
                <Badge variant="outline">{lead.channel}</Badge>
              </div>
              <SheetTitle className="mt-1">{lead.name}</SheetTitle>
              <SheetDescription>{lead.subject}</SheetDescription>
            </SheetHeader>

            <div className="mt-5 space-y-5 text-sm">
              <LeadStageSelect
                leadId={lead.id}
                stage={lead.stage}
                onSelectStage={onSelectStage}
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

              <div className="flex flex-wrap items-center gap-2 border-t border-border pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onEditLead(lead);
                  }}
                >
                  <Pencil size={14} />
                  Editar captação
                </Button>
                {nextStage !== null && (
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => {
                      onAdvanceStage(lead.id);
                    }}
                  >
                    {`Avançar para ${nextStage}`}
                    <ArrowRight size={14} />
                  </Button>
                )}
                <Button asChild variant="outline" size="sm">
                  <Link to="/clientes">
                    <UsersRound size={14} />
                    Abrir clientes
                  </Link>
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
