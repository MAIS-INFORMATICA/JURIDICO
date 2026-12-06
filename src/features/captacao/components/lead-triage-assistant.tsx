import { CheckCircle2, ListChecks, Sparkles } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { buildTriageSuggestion } from "@/features/captacao/triage-rules";
import type { LeadCaptacao, TriageSuggestion } from "@/features/captacao/types";

export interface LeadTriageAssistantProps {
  readonly lead: LeadCaptacao;
  readonly onApplySuggestion: (leadId: string, suggestion: TriageSuggestion) => void;
  readonly onApplyMissingChecklist: (leadId: string, labels: ReadonlyArray<string>) => void;
}

export function LeadTriageAssistant({
  lead,
  onApplySuggestion,
  onApplyMissingChecklist,
}: LeadTriageAssistantProps): ReactElement {
  const suggestion = buildTriageSuggestion(lead);
  const triageHistory = lead.triageHistory ?? [];

  return (
    <div className="min-w-0 space-y-3 rounded-lg border border-border bg-muted/20 p-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <Sparkles size={14} className="shrink-0 text-primary" />
          <h3 className="font-semibold tracking-wide text-foreground uppercase">
            Triagem assistida por regras
          </h3>
        </div>
        <Badge variant="outline">{lead.area}</Badge>
      </div>

      <p className="break-words rounded-md border border-border bg-background/80 p-2.5 text-muted-foreground">
        {suggestion.justification}
      </p>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="min-w-0">
          <span className="text-muted-foreground">Responsável sugerido</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {suggestion.suggestedResponsible}
          </p>
        </div>
        <div className="min-w-0">
          <span className="text-muted-foreground">Retorno sugerido</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {suggestion.suggestedNextFollowUp}
          </p>
        </div>
        <div className="min-w-0 sm:col-span-2">
          <span className="text-muted-foreground">Próxima ação sugerida</span>
          <p className="mt-0.5 break-words font-medium text-foreground">
            {suggestion.suggestedNextAction}
          </p>
        </div>
      </div>

      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button
          type="button"
          size="sm"
          className="h-auto min-h-8 w-full whitespace-normal py-1.5 text-xs sm:w-auto"
          onClick={() => {
            onApplySuggestion(lead.id, suggestion);
          }}
        >
          <CheckCircle2 size={14} className="shrink-0" />
          Confirmar sugestão de triagem
        </Button>

        {suggestion.missingChecklist.length > 0 ? (
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="h-auto min-h-8 w-full whitespace-normal py-1.5 text-xs sm:w-auto"
            onClick={() => {
              onApplyMissingChecklist(lead.id, suggestion.missingChecklist);
            }}
          >
            <ListChecks size={14} className="shrink-0" />
            {`Aplicar ${suggestion.missingChecklist.length} itens padrão no checklist`}
          </Button>
        ) : (
          <span className="inline-flex items-center text-[11px] text-muted-foreground">
            Checklist padrão completo para a área.
          </span>
        )}
      </div>

      <div className="space-y-1.5 border-t border-border pt-2.5">
        <h4 className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Histórico da triagem
        </h4>
        {triageHistory.length === 0 ? (
          <p className="text-muted-foreground">Nenhuma confirmação de triagem registrada ainda.</p>
        ) : (
          <ul className="space-y-1.5">
            {triageHistory.map((entry) => (
              <li
                key={entry.id}
                className="min-w-0 rounded-md border border-border bg-background/70 p-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="min-w-0 break-words font-semibold text-foreground">
                    {entry.action}
                  </span>
                  <span className="shrink-0 text-[11px] text-muted-foreground">
                    {entry.dateLabel}
                  </span>
                </div>
                <p className="mt-0.5 break-words text-muted-foreground">
                  {`${entry.actor} · ${entry.justification}`}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
