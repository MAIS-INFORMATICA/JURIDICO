<<<<<<< HEAD
import { Copy, Pencil } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
=======
import { AlertCircle, CheckCircle2, Scale } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
>>>>>>> feat/estrutura-e-telas-front
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { PrevChecklistPanel } from "@/features/analise-previdenciaria/components/prev-checklist-panel";
<<<<<<< HEAD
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
=======
import {
  PREV_STATUS_BADGE_CLASSES,
  formatContributionTime,
  formatPrevBrl,
} from "@/features/analise-previdenciaria/types";
import type { PrevAnalysis } from "@/features/analise-previdenciaria/types";
>>>>>>> feat/estrutura-e-telas-front

export interface PrevDetailSheetProps {
  readonly analysis: PrevAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
<<<<<<< HEAD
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
      <SheetHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[analysis.status]}>
              {analysis.status}
            </Badge>
            <Badge variant="secondary">{analysis.species}</Badge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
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
              onClick={() => {
                onEdit(analysis);
              }}
            >
              <Pencil size={14} />
              Editar análise
            </Button>
          </div>
        </div>
        <SheetTitle>{analysis.insuredName}</SheetTitle>
        <SheetDescription>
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
=======
  readonly onToggleChecklistItem: (analysisId: string, docId: string) => void;
>>>>>>> feat/estrutura-e-telas-front
}

export function PrevDetailSheet({
  analysis,
  onOpenChange,
<<<<<<< HEAD
  onEdit,
  onStatusChange,
  onToggleChecklistItem,
  onAddChecklistItem,
=======
  onToggleChecklistItem,
>>>>>>> feat/estrutura-e-telas-front
}: PrevDetailSheetProps): ReactElement {
  return (
    <Sheet open={analysis !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {analysis !== null && (
<<<<<<< HEAD
          <PrevDetailBody
            key={`${analysis.id}-${analysis.gender}`}
            analysis={analysis}
            onEdit={onEdit}
            onStatusChange={onStatusChange}
            onToggleChecklistItem={onToggleChecklistItem}
            onAddChecklistItem={onAddChecklistItem}
          />
=======
          <div className="space-y-5 pt-2">
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={PREV_STATUS_BADGE_CLASSES[analysis.status]}>
                  {analysis.status}
                </Badge>
                <Badge variant="secondary">{analysis.species}</Badge>
              </div>
              <SheetTitle>{analysis.insuredName}</SheetTitle>
              <SheetDescription>
                {analysis.protocolCode} · CPF {analysis.maskedCpf}
              </SheetDescription>
            </SheetHeader>

            <div className="grid grid-cols-2 gap-3 rounded-lg border bg-muted/40 p-3.5 text-xs">
              <div>
                <span className="text-muted-foreground">Tempo fictício apurado</span>
                <p className="font-semibold text-foreground">
                  {formatContributionTime(analysis.contributionYears, analysis.contributionMonths)}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Carência simulada</span>
                <p className="font-semibold text-foreground">{analysis.carenciaMonths} meses</p>
              </div>
              <div>
                <span className="text-muted-foreground">RMI estimada fictícia</span>
                <p className="font-semibold text-gold">{formatPrevBrl(analysis.estimatedRmiBrl)}</p>
              </div>
              <div>
                <span className="text-muted-foreground">DER simulada</span>
                <p className="font-semibold text-foreground">{analysis.simulatedDer}</p>
              </div>
              <p className="col-span-2 text-muted-foreground">{analysis.note}</p>
            </div>

            <PrevChecklistPanel
              analysisId={analysis.id}
              checklist={analysis.checklist}
              onToggleItem={onToggleChecklistItem}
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
>>>>>>> feat/estrutura-e-telas-front
        )}
      </SheetContent>
    </Sheet>
  );
}
