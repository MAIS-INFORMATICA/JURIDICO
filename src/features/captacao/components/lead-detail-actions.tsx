import { Link } from "@tanstack/react-router";
import { Archive, ArrowRight, Copy, Pencil, UserCheck, UsersRound } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import type { LeadCaptacao } from "@/features/captacao/types";
import { getNextCaptacaoStage } from "@/features/captacao/utils";

export interface LeadDetailActionsProps {
  readonly lead: LeadCaptacao;
  readonly onEditLead: (lead: LeadCaptacao) => void;
  readonly onAdvanceStage: (leadId: string) => void;
  readonly onConvertToClient: (lead: LeadCaptacao) => void;
  readonly onDuplicateLead: (lead: LeadCaptacao) => void;
  readonly onArchiveLead: (lead: LeadCaptacao) => void;
}

export function LeadDetailActions({
  lead,
  onEditLead,
  onAdvanceStage,
  onConvertToClient,
  onDuplicateLead,
  onArchiveLead,
}: LeadDetailActionsProps): ReactElement {
  const nextStage = getNextCaptacaoStage(lead.stage);
  const isConverted = lead.stage === "Convertido";

  return (
    <div className="space-y-3 border-t border-border pt-4">
      <div className="space-y-2 rounded-lg border border-border bg-muted/20 p-3">
        <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Ações rápidas em memória
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="sm"
            variant={isConverted ? "secondary" : "default"}
            disabled={isConverted}
            onClick={() => {
              onConvertToClient(lead);
            }}
          >
            <UserCheck size={14} />
            {isConverted ? "Convertido (simulação)" : "Converter em cliente (simulação)"}
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              onDuplicateLead(lead);
            }}
          >
            <Copy size={14} />
            Duplicar lead
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => {
              onArchiveLead(lead);
            }}
          >
            <Archive size={14} />
            Arquivar lead
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => {
            onEditLead(lead);
          }}
        >
          <Pencil size={14} />
          Editar captação
        </Button>
        {nextStage !== null && (
          <Button
            type="button"
            size="sm"
            onClick={() => {
              onAdvanceStage(lead.id);
            }}
          >
            {`Avançar para ${nextStage}`}
            <ArrowRight size={14} />
          </Button>
        )}
        <Button asChild variant="outline" size="sm">
          <Link to="/clientes">
            <UsersRound size={14} />
            Abrir clientes
          </Link>
        </Button>
      </div>
    </div>
  );
}
