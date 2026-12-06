import { Plus, ShieldAlert } from "lucide-react";
import type { ReactElement } from "react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ContractClauseForm } from "@/features/analise-contratos/components/contract-clause-form";
import { ATTENTION_BADGE_CLASSES, formatContractBrl } from "@/features/analise-contratos/types";
import type { ContractClauseFlag, NewContractClauseInput } from "@/features/analise-contratos/types";

export interface ContractClausesSectionProps {
  readonly analysisId: string;
  readonly clauses: ReadonlyArray<ContractClauseFlag>;
  readonly onAddClause: (analysisId: string, clause: NewContractClauseInput) => void;
}

export function ContractClausesSection({
  analysisId,
  clauses,
  onAddClause,
}: ContractClausesSectionProps): ReactElement {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2 text-xs font-semibold text-foreground">
          <ShieldAlert size={14} className="shrink-0" />
          <span className="min-w-0 break-words">Cláusulas sinalizadas ({clauses.length})</span>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full sm:w-auto"
          onClick={() => {
            setFormOpen((prev) => !prev);
          }}
        >
          <Plus size={14} />
          {formOpen ? "Fechar" : "Adicionar cláusula"}
        </Button>
      </div>

      {formOpen && (
        <ContractClauseForm
          analysisId={analysisId}
          onAddClause={onAddClause}
          onSubmitted={() => {
            setFormOpen(false);
          }}
        />
      )}

      {clauses.map((clause) => (
        <article key={clause.id} className="min-w-0 space-y-1.5 rounded-lg border p-3 text-xs">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <p className="min-w-0 flex-1 break-words font-semibold text-foreground">
              {clause.title}
            </p>
            <Badge
              variant="outline"
              className={`shrink-0 ${ATTENTION_BADGE_CLASSES[clause.attention]}`}
            >
              {clause.attention}
            </Badge>
          </div>
          <p className="break-words text-muted-foreground">{clause.summary}</p>
          <p className="font-medium text-foreground tabular-nums">
            Impacto estimado fictício: {formatContractBrl(clause.estimatedImpactBrl)}
          </p>
        </article>
      ))}
    </div>
  );
}
