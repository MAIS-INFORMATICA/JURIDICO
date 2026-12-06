import { ArrowRight, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { LeadChecklistProgress } from "@/features/captacao/components/lead-checklist-progress";
import {
  CAPTACAO_ETAPAS,
  STAGE_BADGE_VARIANTS,
  URGENCY_BADGE_VARIANTS,
} from "@/features/captacao/constants";
import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency, getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadBoardProps {
  readonly leads: ReadonlyArray<LeadCaptacao>;
  readonly onSelectLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
}

export function LeadBoard({ leads, onSelectLead, onAdvanceStage }: LeadBoardProps): ReactElement {
  return (
    <section
      aria-label="Quadro de captação por etapas"
      className="grid min-w-0 grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
    >
      {CAPTACAO_ETAPAS.map((stage) => {
        const stageLeads = leads.filter((lead) => lead.stage === stage);

        return (
          <div key={stage} className="dashboard-card flex min-w-0 flex-col gap-3 p-3.5 sm:p-4">
            <div className="flex items-center justify-between gap-2 border-b border-border pb-2.5">
              <h2 className="min-w-0 truncate text-sm font-semibold text-foreground">{stage}</h2>
              <Badge variant={STAGE_BADGE_VARIANTS[stage]} className="shrink-0">
                {stageLeads.length}
              </Badge>
            </div>

            {stageLeads.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                Nenhuma captação nesta etapa.
              </p>
            ) : (
              <div className="flex min-w-0 flex-col gap-3">
                {stageLeads.map((lead) => {
                  const nextStage = getNextCaptacaoStage(lead.stage);

                  return (
                    <article
                      key={lead.id}
                      className="min-w-0 rounded-lg border border-border bg-background/60 p-3 transition-colors hover:border-primary/40 sm:p-3.5"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <h3 className="break-words text-sm font-semibold text-foreground">
                            {lead.name}
                          </h3>
                          <p className="break-words text-[11px] text-muted-foreground">
                            {lead.city} · {lead.createdAtLabel}
                          </p>
                        </div>
                        <Badge
                          variant={URGENCY_BADGE_VARIANTS[lead.urgency]}
                          className="shrink-0 text-[10px]"
                        >
                          {`Urgência ${lead.urgency}`}
                        </Badge>
                      </div>

                      <p className="mt-2 break-words text-xs font-medium text-foreground">
                        {lead.subject}
                      </p>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span className="min-w-0 break-words">{lead.area}</span>
                        <Badge variant="outline" className="max-w-full shrink-0 text-[10px]">
                          {lead.channel}
                        </Badge>
                      </div>

                      <div className="mt-2.5 min-w-0">
                        <LeadChecklistProgress leadName={lead.name} checklist={lead.checklist} />
                      </div>

                      <div className="mt-2 flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-muted-foreground">
                        <span className="min-w-0 break-words">{lead.nextFollowUpLabel}</span>
                        <span className="shrink-0 font-semibold text-foreground tabular-nums">
                          {formatCaptacaoCurrency(lead.estimatedValue)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 min-w-[96px] flex-1 text-xs"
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
                            className="h-7 min-w-[96px] flex-1 text-xs"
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
            )}
          </div>
        );
      })}
    </section>
  );
}
