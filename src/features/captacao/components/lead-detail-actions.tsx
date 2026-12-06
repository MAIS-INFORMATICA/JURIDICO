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
  const isConverted = lead.convertedClientId !== undefined || lead.stage === "Convertido";

  return (
    <div className="min-w-0 space-y-3 border-t border-border pt-4">
      <div className="space-y-2 rounded-lg border border-border bg-muted/20 p-3">
        <p className="text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
          Ações rápidas em memória
        </p>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <Button
            type="button"
            size="sm"
            variant={isConverted ? "secondary" : "default"}
            className="h-auto min-h-8 w-full min-w-0 py-1.5 text-center whitespace-normal sm:col-span-2"
            disabled={isConverted}
            onClick={() => {
              onConvertToClient(lead);
            }}
          >
            <UserCheck size={14} className="shrink-0" />
            {isConverted ? "Convertido (simulação)" : "Converter em cliente (simulação)"}
          </Button>
          {lead.convertedClientId !== undefined && (
            <p className="break-all text-[11px] text-muted-foreground sm:col-span-2">
              {`Cliente simulado vinculado: ${lead.convertedClientId}`}
            </p>
          )}
          <Button
            type="button"
            size="sm"
            variant="outline"
            className="w-full min-w-0"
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
            className="w-full min-w-0"
            onClick={() => {
              onArchiveLead(lead);
            }}
          >
            <Archive size={14} />
            Arquivar lead
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="w-full min-w-0 sm:w-auto"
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
            className="w-full min-w-0 sm:w-auto"
            onClick={() => {
              onAdvanceStage(lead.id);
            }}
          >
            {`Avançar para ${nextStage}`}
            <ArrowRight size={14} />
          </Button>
        )}
        <Button asChild variant="outline" size="sm" className="w-full min-w-0 sm:w-auto">
          <Link to="/clientes">
            <UsersRound size={14} />
            Abrir clientes
          </Link>
        </Button>
      </div>
    </div>
  );
}
