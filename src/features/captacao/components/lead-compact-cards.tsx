import { ArrowRight, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LeadChecklistProgress } from "@/features/captacao/components/lead-checklist-progress";
import { STAGE_BADGE_VARIANTS, URGENCY_BADGE_VARIANTS } from "@/features/captacao/constants";
import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency, getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadCompactCardsProps {
  readonly leads: ReadonlyArray<LeadCaptacao>;
  readonly onSelectLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
}

export function LeadCompactCards({
  leads,
  onSelectLead,
  onAdvanceStage,
}: LeadCompactCardsProps): ReactElement {
  return (
    <div className="grid min-w-0 grid-cols-1 gap-3 md:grid-cols-2 xl:hidden">
      {leads.map((lead) => {
        const nextStage = getNextCaptacaoStage(lead.stage);

        return (
          <article
            key={lead.id}
            className="dashboard-card flex min-w-0 flex-col gap-2.5 p-3.5 text-xs sm:p-4"
          >
            <div className="flex flex-col items-start gap-1.5">
              <div className="w-full min-w-0">
                <h3 className="text-sm font-semibold text-foreground">{lead.name}</h3>
                <p className="text-[11px] text-muted-foreground">
                  {lead.city} · {lead.createdAtLabel}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant={STAGE_BADGE_VARIANTS[lead.stage]}>{lead.stage}</Badge>
                <Badge variant={URGENCY_BADGE_VARIANTS[lead.urgency]} className="text-[10px]">
                  {`Urgência ${lead.urgency}`}
                </Badge>
              </div>
            </div>

            <p className="text-xs font-medium text-foreground">{lead.subject}</p>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
              <span className="min-w-0">{lead.area}</span>
              <Badge variant="outline" className="max-w-full shrink-0 text-[10px]">
                {lead.channel}
              </Badge>
            </div>

            <LeadChecklistProgress leadName={lead.name} checklist={lead.checklist} />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-2 text-[11px] text-muted-foreground">
              <span className="min-w-0">{lead.nextFollowUpLabel}</span>
              <span className="shrink-0 text-sm font-semibold text-foreground tabular-nums">
                {formatCaptacaoCurrency(lead.estimatedValue)}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 min-w-[100px] flex-1 text-xs"
                onClick={() => {
                  onSelectLead(lead);
                }}
              >
                <Eye size={13} />
                Detalhes
              </Button>
              {nextStage === null ? (
                <Badge variant="secondary" className="h-7 shrink-0 px-2.5 text-[11px]">
                  Concluído
                </Badge>
              ) : (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="h-7 min-w-[100px] flex-1 text-xs"
                  aria-label={`Avançar ${lead.name} para ${nextStage}`}
                  onClick={() => {
                    onAdvanceStage(lead.id);
                  }}
                >
                  Avançar
                  <ArrowRight size={13} />
                </Button>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
