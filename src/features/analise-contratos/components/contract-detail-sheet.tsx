<<<<<<< HEAD
import { AlertCircle, Copy, Pencil } from "lucide-react";
import { useState } from "react";
import type { ReactElement } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
=======
import { AlertCircle, Percent, ShieldAlert } from "lucide-react";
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
<<<<<<< HEAD
import { ContractClausesSection } from "@/features/analise-contratos/components/contract-clauses-section";
import { ContractDetailSummary } from "@/features/analise-contratos/components/contract-detail-summary";
import { ContractSimulator } from "@/features/analise-contratos/components/contract-simulator";
import {
  copyContractSummaryText,
  formatContractSummaryText,
} from "@/features/analise-contratos/contract-export";
import { RISK_BADGE_CLASSES } from "@/features/analise-contratos/types";
import type { ContractAnalysis, NewContractClauseInput } from "@/features/analise-contratos/types";
=======
import {
  ATTENTION_BADGE_CLASSES,
  RISK_BADGE_CLASSES,
  formatContractBrl,
  formatMonthlyRate,
} from "@/features/analise-contratos/types";
import type { ContractAnalysis } from "@/features/analise-contratos/types";
>>>>>>> feat/estrutura-e-telas-front

export interface ContractDetailSheetProps {
  readonly analysis: ContractAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
<<<<<<< HEAD
  readonly onEdit: (analysis: ContractAnalysis) => void;
  readonly onAddClause: (analysisId: string, clause: NewContractClauseInput) => void;
}

interface ContractDetailBodyProps {
  readonly analysis: ContractAnalysis;
  readonly onEdit: (analysis: ContractAnalysis) => void;
  readonly onAddClause: (analysisId: string, clause: NewContractClauseInput) => void;
}

function ContractDetailBody({
  analysis,
  onEdit,
  onAddClause,
}: ContractDetailBodyProps): ReactElement {
  const [simulatedRate, setSimulatedRate] = useState<number>(analysis.referenceMonthlyRate);

  async function handleCopySummary(): Promise<void> {
    const copied = await copyContractSummaryText(
      formatContractSummaryText(analysis, simulatedRate),
    );
    if (copied) {
      toast.success("Resumo da análise copiado (simulação fictícia).");
      return;
    }
    toast.error("Não foi possível copiar o resumo automaticamente.");
  }

  return (
    <div className="space-y-5 pt-2">
      <SheetHeader>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline" className={RISK_BADGE_CLASSES[analysis.risk]}>
              Risco {analysis.risk}
            </Badge>
            <Badge variant="secondary">{analysis.modality}</Badge>
            <Badge variant="outline">{analysis.amortizationSystem}</Badge>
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
              Copiar resumo da análise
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
        <SheetTitle>{analysis.clientName}</SheetTitle>
        <SheetDescription>
          {analysis.contractCode} · {analysis.bankName}
        </SheetDescription>
      </SheetHeader>

      <ContractDetailSummary analysis={analysis} />

      <ContractSimulator
        analysis={analysis}
        simulatedRate={simulatedRate}
        onSimulatedRateChange={setSimulatedRate}
      />

      <ContractClausesSection
        analysisId={analysis.id}
        clauses={analysis.clauses}
        onAddClause={onAddClause}
      />

      <div className="flex items-start gap-2 rounded-md border border-dashed bg-muted/30 p-3 text-[11px] text-muted-foreground">
        <AlertCircle size={14} className="mt-0.5 shrink-0" />
        <p>
          Simulação exclusivamente demonstrativa em memória local, sem leitura automática por IA
          externa e sem consulta à base do Bacen.
        </p>
      </div>
    </div>
  );
=======
>>>>>>> feat/estrutura-e-telas-front
}

export function ContractDetailSheet({
  analysis,
  onOpenChange,
<<<<<<< HEAD
  onEdit,
  onAddClause,
=======
>>>>>>> feat/estrutura-e-telas-front
}: ContractDetailSheetProps): ReactElement {
  return (
    <Sheet open={analysis !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {analysis !== null && (
<<<<<<< HEAD
          <ContractDetailBody
            key={`${analysis.id}-${analysis.referenceMonthlyRate}`}
            analysis={analysis}
            onEdit={onEdit}
            onAddClause={onAddClause}
          />
=======
          <div className="space-y-5 pt-2">
            <SheetHeader>
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={RISK_BADGE_CLASSES[analysis.risk]}>
                  Risco {analysis.risk}
                </Badge>
                <Badge variant="secondary">{analysis.modality}</Badge>
              </div>
              <SheetTitle>{analysis.clientName}</SheetTitle>
              <SheetDescription>
                {analysis.contractCode} · {analysis.bankName}
              </SheetDescription>
            </SheetHeader>

            <div className="rounded-lg border bg-muted/40 p-3.5 text-xs">
              <p className="font-medium text-foreground">Resumo contratual fictício</p>
              <div className="mt-2.5 grid grid-cols-2 gap-3">
                <div>
                  <span className="text-muted-foreground">Valor financiado</span>
                  <p className="font-semibold text-foreground">
                    {formatContractBrl(analysis.financedAmountBrl)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Potencial revisional</span>
                  <p className="font-semibold text-gold">
                    {formatContractBrl(analysis.revisionPotentialBrl)}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Parcelas pagas</span>
                  <p className="font-semibold text-foreground">
                    {analysis.installmentsPaid} de {analysis.installmentsTotal}
                  </p>
                </div>
                <div>
                  <span className="text-muted-foreground">Data da simulação</span>
                  <p className="font-semibold text-foreground">{analysis.analyzedAt}</p>
                </div>
              </div>
              <p className="mt-3 text-muted-foreground">{analysis.note}</p>
            </div>

            <div className="rounded-lg border p-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <Percent size={14} />
                Comparativo taxa aplicada vs. referência fictícia
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center text-xs">
                <div className="rounded-md bg-muted/60 p-2.5">
                  <span className="block text-[11px] text-muted-foreground">Aplicada</span>
                  <strong className="text-sm text-destructive">
                    {formatMonthlyRate(analysis.appliedMonthlyRate)}
                  </strong>
                </div>
                <div className="rounded-md bg-muted/60 p-2.5">
                  <span className="block text-[11px] text-muted-foreground">Referência</span>
                  <strong className="text-sm text-foreground">
                    {formatMonthlyRate(analysis.referenceMonthlyRate)}
                  </strong>
                </div>
                <div className="rounded-md bg-muted/60 p-2.5">
                  <span className="block text-[11px] text-muted-foreground">Diferença</span>
                  <strong className="text-sm text-gold">
                    +
                    {(analysis.appliedMonthlyRate - analysis.referenceMonthlyRate)
                      .toFixed(2)
                      .replace(".", ",")}{" "}
                    p.p.
                  </strong>
                </div>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
                <ShieldAlert size={14} />
                Cláusulas sinalizadas ({analysis.clauses.length})
              </div>
              {analysis.clauses.map((clause) => (
                <article key={clause.id} className="space-y-1.5 rounded-lg border p-3 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-foreground">{clause.title}</p>
                    <Badge variant="outline" className={ATTENTION_BADGE_CLASSES[clause.attention]}>
                      {clause.attention}
                    </Badge>
                  </div>
                  <p className="text-muted-foreground">{clause.summary}</p>
                  <p className="font-medium text-foreground">
                    Impacto estimado fictício: {formatContractBrl(clause.estimatedImpactBrl)}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex items-start gap-2 rounded-md border border-dashed bg-muted/30 p-3 text-[11px] text-muted-foreground">
              <AlertCircle size={14} className="mt-0.5 shrink-0" />
              <p>
                Simulação exclusivamente demonstrativa em memória local, sem leitura automática por
                IA externa e sem consulta à base do Bacen.
              </p>
            </div>
          </div>
>>>>>>> feat/estrutura-e-telas-front
        )}
      </SheetContent>
    </Sheet>
  );
}
