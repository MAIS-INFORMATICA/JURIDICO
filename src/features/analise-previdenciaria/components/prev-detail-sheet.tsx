import { AlertCircle, CheckCircle2, Pencil, Scale } from "lucide-react";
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
import { PrevChecklistPanel } from "@/features/analise-previdenciaria/components/prev-checklist-panel";
import { PrevDetailSummary } from "@/features/analise-previdenciaria/components/prev-detail-summary";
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
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {analysis !== null && (
          <div className="space-y-5 pt-2">
            <SheetHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[analysis.status]}>
                    {analysis.status}
                  </Badge>
                  <Badge variant="secondary">{analysis.species}</Badge>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    onEdit(analysis);
                  }}
                >
                  <Pencil size={14} />
                  Editar análise
                </Button>
              </div>
              <SheetTitle>{analysis.insuredName}</SheetTitle>
              <SheetDescription>
                {analysis.protocolCode} · CPF {analysis.maskedCpf}
              </SheetDescription>
            </SheetHeader>

            <PrevDetailSummary analysis={analysis} onStatusChange={onStatusChange} />

            <PrevChecklistPanel
              analysisId={analysis.id}
              checklist={analysis.checklist}
              onToggleItem={onToggleChecklistItem}
              onAddItem={onAddChecklistItem}
            />

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Scale size={14} />
                Quadro comparativo de regras fictícias
              </div>
              {analysis.rules.map((rule) => (
                <article key={rule.id} className="space-y-1 rounded-lg border p-3 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-foreground">{rule.ruleName}</p>
                    <Badge variant={rule.eligible ? "secondary" : "outline"}>
                      <CheckCircle2 size={12} className="mr-1" />
                      {rule.eligible ? "Atingida" : "Pendente"}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">Requisito: {rule.requirement}</p>
                  <p className="font-medium text-foreground">Situação: {rule.simulatedSituation}</p>
                </article>
              ))}
            </div>

            <div className="flex items-start gap-2 rounded-md border border-dashed bg-muted/30 p-3 text-[11px] text-muted-foreground">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <p>
                Simulação exclusivamente visual em memória local, sem consulta à API do INSS/CNIS e
                sem persistência em servidor.
              </p>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
