import { ArrowRight, Eye } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { LeadChecklistProgress } from "@/features/captacao/components/lead-checklist-progress";
import { STAGE_BADGE_VARIANTS, URGENCY_BADGE_VARIANTS } from "@/features/captacao/constants";
import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency, getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadCompactTableProps {
  readonly leads: ReadonlyArray<LeadCaptacao>;
  readonly onSelectLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
}

export function LeadCompactTable({
  leads,
  onSelectLead,
  onAdvanceStage,
}: LeadCompactTableProps): ReactElement {
  return (
    <section
      aria-label="Lista de captação em tabela"
      className="dashboard-card min-w-0 overflow-hidden"
    >
      <div className="w-full overflow-x-auto">
        <Table className="min-w-[540px] lg:min-w-full">
          <TableHeader>
            <TableRow>
              <TableHead className="min-w-40">Captação</TableHead>
              <TableHead className="hidden lg:table-cell">Área / Canal</TableHead>
              <TableHead>Etapa</TableHead>
              <TableHead className="hidden md:table-cell">Urgência</TableHead>
              <TableHead className="min-w-36">Checklist</TableHead>
              <TableHead className="hidden sm:table-cell">Potencial / Retorno</TableHead>
              <TableHead className="text-right">Ações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {leads.map((lead) => {
              const nextStage = getNextCaptacaoStage(lead.stage);

              return (
                <TableRow key={lead.id}>
                  <TableCell className="align-top">
                    <div className="break-words font-semibold text-foreground">{lead.name}</div>
                    <div className="break-words text-xs text-muted-foreground">{lead.subject}</div>
                    <div className="text-[11px] text-muted-foreground">{lead.city}</div>
                  </TableCell>
                  <TableCell className="hidden align-top text-xs lg:table-cell">
                    <div className="text-foreground">{lead.area}</div>
                    <Badge variant="outline" className="mt-1 text-[10px]">
                      {lead.channel}
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top whitespace-nowrap">
                    <Badge variant={STAGE_BADGE_VARIANTS[lead.stage]}>{lead.stage}</Badge>
                  </TableCell>
                  <TableCell className="hidden align-top whitespace-nowrap md:table-cell">
                    <Badge variant={URGENCY_BADGE_VARIANTS[lead.urgency]} className="text-[10px]">
                      {`Urgência ${lead.urgency}`}
                    </Badge>
                  </TableCell>
                  <TableCell className="align-top">
                    <LeadChecklistProgress leadName={lead.name} checklist={lead.checklist} />
                  </TableCell>
                  <TableCell className="hidden align-top text-xs sm:table-cell">
                    <div className="font-semibold text-foreground whitespace-nowrap tabular-nums">
                      {formatCaptacaoCurrency(lead.estimatedValue)}
                    </div>
                    <div className="text-[11px] text-muted-foreground">
                      {lead.nextFollowUpLabel}
                    </div>
                  </TableCell>
                  <TableCell className="text-right align-top">
                    <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-7 text-xs"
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
                          className="h-7 text-xs"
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
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </section>
  );
}
