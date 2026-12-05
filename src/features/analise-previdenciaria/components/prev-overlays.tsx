import type { ReactElement } from "react";
import { PrevDetailSheet } from "@/features/analise-previdenciaria/components/prev-detail-sheet";
import { PrevFormDialog } from "@/features/analise-previdenciaria/components/prev-form-dialog";
import type {
  NewChecklistDocInput,
  NewPrevAnalysisInput,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";

export interface PrevOverlaysProps {
  readonly selectedAnalysis: PrevAnalysis | null;
  readonly formOpen: boolean;
  readonly editingAnalysis: PrevAnalysis | null;
  readonly onCloseSheet: () => void;
  readonly onOpenEdit: (analysis: PrevAnalysis) => void;
  readonly onStatusChange: (analysisId: string, status: PrevAnalysisStatus) => void;
  readonly onToggleChecklistItem: (analysisId: string, docId: string) => void;
  readonly onAddChecklistItem: (analysisId: string, doc: NewChecklistDocInput) => void;
  readonly onFormOpenChange: (open: boolean) => void;
  readonly onSubmitForm: (input: NewPrevAnalysisInput) => void;
}

export function PrevOverlays({
  selectedAnalysis,
  formOpen,
  editingAnalysis,
  onCloseSheet,
  onOpenEdit,
  onStatusChange,
  onToggleChecklistItem,
  onAddChecklistItem,
  onFormOpenChange,
  onSubmitForm,
}: PrevOverlaysProps): ReactElement {
  return (
    <>
      <PrevDetailSheet
        analysis={selectedAnalysis}
        onOpenChange={(open) => {
          if (!open) {
            onCloseSheet();
          }
        }}
        onEdit={onOpenEdit}
        onStatusChange={onStatusChange}
        onToggleChecklistItem={onToggleChecklistItem}
        onAddChecklistItem={onAddChecklistItem}
      />
      <PrevFormDialog
        open={formOpen}
        editingAnalysis={editingAnalysis}
        onOpenChange={onFormOpenChange}
        onSubmit={onSubmitForm}
      />
    </>
  );
}
