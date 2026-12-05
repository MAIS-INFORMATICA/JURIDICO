import { AlertCircle, Copy, Pencil } from "lucide-react";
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
import { ContractClausesSection } from "@/features/analise-contratos/components/contract-clauses-section";
import { ContractDetailSummary } from "@/features/analise-contratos/components/contract-detail-summary";
import { ContractSimulator } from "@/features/analise-contratos/components/contract-simulator";
import {
  copyContractSummaryText,
  formatContractSummaryText,
} from "@/features/analise-contratos/contract-export";
import { RISK_BADGE_CLASSES } from "@/features/analise-contratos/types";
import type { ContractAnalysis, NewContractClauseInput } from "@/features/analise-contratos/types";

export interface ContractDetailSheetProps {
  readonly analysis: ContractAnalysis | null;
  readonly onOpenChange: (open: boolean) => void;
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
}

export function ContractDetailSheet({
  analysis,
  onOpenChange,
  onEdit,
  onAddClause,
}: ContractDetailSheetProps): ReactElement {
  return (
    <Sheet open={analysis !== null} onOpenChange={onOpenChange}>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        {analysis !== null && (
          <ContractDetailBody
            key={`${analysis.id}-${analysis.referenceMonthlyRate}`}
            analysis={analysis}
            onEdit={onEdit}
            onAddClause={onAddClause}
          />
        )}
      </SheetContent>
    </Sheet>
  );
}
