import { AlertCircle, CheckCircle2, Scale } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import type { PrevRuleComparison } from "@/features/analise-previdenciaria/types";

export interface PrevRulesListProps {
  readonly rules: ReadonlyArray<PrevRuleComparison>;
}

export function PrevRulesList({ rules }: PrevRulesListProps): ReactElement {
  return (
    <div className="space-y-4">
      <div className="space-y-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
          <Scale size={14} />
          Quadro comparativo de regras fictícias
        </div>
        {rules.map((rule) => (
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
          Simulação exclusivamente visual em memória local, sem consulta à API do INSS/CNIS e sem
          persistência em servidor.
        </p>
      </div>
    </div>
  );
}
