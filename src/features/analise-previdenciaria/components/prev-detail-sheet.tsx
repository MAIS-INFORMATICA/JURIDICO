import { Copy, Pencil } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PrevChecklistPanel } from "@/features/analise-previdenciaria/components/prev-checklist-panel";
import { PrevDetailSummary } from "@/features/analise-previdenciaria/components/prev-detail-summary";
import { PrevPointsSimulator } from "@/features/analise-previdenciaria/components/prev-points-simulator";
import { PrevRulesList } from "@/features/analise-previdenciaria/components/prev-rules-list";
import { copyPrevSummaryText, formatPrevSummaryText } from "@/features/analise-previdenciaria/prev-export";
import { getDefaultTargetPoints } from "@/features/analise-previdenciaria/prev-points-calc";
import { PREV_STATUS_BADGE_CLASSES } from "@/features/analise-previdenciaria/types";
import type {
  NewChecklistDocInput,
  PrevAnalysis,
  PrevAnalysisStatus,
} from "@/features/analise-previdenciaria/types";

export interface PrevDetailSheetProps {
  readonly analysis: PrevAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
  readonly onEdit: (analysis: PrevAnalysis) => void;
  readonly onStatusChange: (analysisId: string, status: PrevAnalysisStatus) => void;
  readonly onToggleChecklistItem: (analysisId: string, docId: string) => void;
  readonly onAddChecklistItem: (analysisId: string, doc: NewChecklistDocInput) => void;
}

type PrevDetailBodyProps = Omit<PrevDetailSheetProps, "analysis" | "onOpenChange"> & {
  readonly analysis: PrevAnalysis;
};

function PrevDetailBody({
  analysis,
  onEdit,
  onStatusChange,
  onToggleChecklistItem,
  onAddChecklistItem,
}: PrevDetailBodyProps): ReactElement {
  const [targetPoints, setTargetPoints] = useState<number>(getDefaultTargetPoints(analysis));

  async function handleCopySummary(): Promise<void> {
    const copied = await copyPrevSummaryText(formatPrevSummaryText(analysis, targetPoints));
    if (copied) {
      toast.success("Resumo previdenciário copiado (simulação fictícia).");
      return;
    }
    toast.error("Não foi possível copiar o resumo automaticamente.");
  }

  return (
    <div className="space-y-5 pt-2">
      <SheetHeader className="space-y-2 text-left">
        <div className="flex flex-col gap-2 pr-7 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[analysis.status]}>
              {analysis.status}
            </Badge>
            <Badge variant="secondary">{analysis.species}</Badge>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => {
                void handleCopySummary();
              }}
            >
              <Copy size={14} />
              Copiar resumo previdenciário
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full sm:w-auto"
              onClick={() => {
                onEdit(analysis);
              }}
            >
              <Pencil size={14} />
              Editar análise
            </Button>
          </div>
        </div>
        <SheetTitle className="min-w-0 break-words">{analysis.insuredName}</SheetTitle>
        <SheetDescription className="min-w-0 break-words">
          {analysis.protocolCode} · CPF {analysis.maskedCpf}
        </SheetDescription>
      </SheetHeader>

      <PrevDetailSummary analysis={analysis} onStatusChange={onStatusChange} />
      <PrevPointsSimulator
        analysis={analysis}
        targetPoints={targetPoints}
        onTargetPointsChange={setTargetPoints}
      />
      <PrevChecklistPanel
        analysisId={analysis.id}
        checklist={analysis.checklist}
        onToggleItem={onToggleChecklistItem}
        onAddItem={onAddChecklistItem}
      />
      <PrevRulesList rules={analysis.rules} />
    </div>
  );
}

export function PrevDetailSheet({
  analysis,
  onOpenChange,
  onEdit,
  onStatusChange,
  onToggleChecklistItem,
  onAddChecklistItem,
}: PrevDetailSheetProps): ReactElement {
  return (
    <Sheet open={analysis !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto p-4 sm:max-w-xl sm:p-6">
        {analysis !== null && (
          <PrevDetailBody
            key={`${analysis.id}-${analysis.gender}`}
            analysis={analysis}
            onEdit={onEdit}
            onStatusChange={onStatusChange}
            onToggleChecklistItem={onToggleChecklistItem}
            onAddChecklistItem={onAddChecklistItem}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}
