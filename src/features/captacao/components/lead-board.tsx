import { ArrowRight, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
<<<<<<< HEAD
import { LeadChecklistProgress } from "@/features/captacao/components/lead-checklist-progress";
import {
  CAPTACAO_ETAPAS,
  STAGE_BADGE_VARIANTS,
  URGENCY_BADGE_VARIANTS,
} from "@/features/captacao/constants";
import type { LeadCaptacao } from "@/features/captacao/types";
=======
import type { CaptacaoEtapa, LeadCaptacao } from "@/features/captacao/types";
import { CAPTACAO_ETAPAS } from "@/features/captacao/constants";
>>>>>>> feat/estrutura-e-telas-front
import { formatCaptacaoCurrency, getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadBoardProps {
  readonly leads: ReadonlyArray<LeadCaptacao>;
  readonly onSelectLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
}

<<<<<<< HEAD
=======
const STAGE_BADGE_VARIANT: Record<CaptacaoEtapa, "default" | "secondary" | "outline"> = {
  "Novo contato": "outline",
  Triagem: "secondary",
  Proposta: "default",
  Convertido: "secondary",
};

>>>>>>> feat/estrutura-e-telas-front
export function LeadBoard({ leads, onSelectLead, onAdvanceStage }: LeadBoardProps): ReactElement {
  return (
    <section
      aria-label="Quadro de captação por etapas"
      className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4"
    >
      {CAPTACAO_ETAPAS.map((stage) => {
        const stageLeads = leads.filter((lead) => lead.stage === stage);
<<<<<<< HEAD
=======
        const badgeVariant = STAGE_BADGE_VARIANT[stage];
>>>>>>> feat/estrutura-e-telas-front

        return (
          <div key={stage} className="dashboard-card flex flex-col gap-3 p-4">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <h2 className="text-sm font-semibold text-foreground">{stage}</h2>
<<<<<<< HEAD
              <Badge variant={STAGE_BADGE_VARIANTS[stage]}>{stageLeads.length}</Badge>
=======
              <Badge variant={badgeVariant}>{stageLeads.length}</Badge>
>>>>>>> feat/estrutura-e-telas-front
            </div>

            {stageLeads.length === 0 ? (
              <p className="py-6 text-center text-xs text-muted-foreground">
                Nenhuma captação nesta etapa.
              </p>
            ) : (
              <div className="flex flex-col gap-3">
                {stageLeads.map((lead) => {
                  const nextStage = getNextCaptacaoStage(lead.stage);

                  return (
                    <article
                      key={lead.id}
                      className="rounded-lg border border-border bg-background/60 p-3.5 transition-colors hover:border-primary/40"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-sm font-semibold text-foreground">{lead.name}</h3>
<<<<<<< HEAD
                          <p className="text-[11px] text-muted-foreground">
                            {lead.city} · {lead.createdAtLabel}
                          </p>
                        </div>
                        <Badge
                          variant={URGENCY_BADGE_VARIANTS[lead.urgency]}
                          className="shrink-0 text-[10px]"
                        >
                          {`Urgência ${lead.urgency}`}
=======
                          <p className="text-[11px] text-muted-foreground">{lead.createdAtLabel}</p>
                        </div>
                        <Badge variant="outline" className="shrink-0 text-[10px]">
                          {lead.channel}
>>>>>>> feat/estrutura-e-telas-front
                        </Badge>
                      </div>

                      <p className="mt-2 text-xs font-medium text-foreground">{lead.subject}</p>

<<<<<<< HEAD
                      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span>{lead.area}</span>
                        <Badge variant="outline" className="text-[10px]">
                          {lead.channel}
                        </Badge>
                      </div>

                      <div className="mt-2.5">
                        <LeadChecklistProgress leadName={lead.name} checklist={lead.checklist} />
                      </div>

                      <div className="mt-2 flex items-center justify-between text-[11px] text-muted-foreground">
                        <span>{lead.nextFollowUpLabel}</span>
=======
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
                        <span>{lead.area}</span>
>>>>>>> feat/estrutura-e-telas-front
                        <span className="font-semibold text-foreground">
                          {formatCaptacaoCurrency(lead.estimatedValue)}
                        </span>
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-2.5">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="h-7 flex-1 text-xs"
                          onClick={() => {
                            onSelectLead(lead);
                          }}
                        >
                          <Eye size={13} />
                          Detalhes
                        </Button>

                        {nextStage === null ? (
                          <Badge variant="secondary" className="h-7 px-2.5 text-[11px]">
                            Concluído
                          </Badge>
                        ) : (
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            className="h-7 flex-1 text-xs"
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
