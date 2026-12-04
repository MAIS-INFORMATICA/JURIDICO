import type { ReactElement } from "react";
import type { LeadCaptacao } from "@/features/captacao/types";
import { formatCaptacaoCurrency } from "@/features/captacao/utils";

export interface LeadDetailInfoProps {
  readonly lead: LeadCaptacao;
}

export function LeadDetailInfo({ lead }: LeadDetailInfoProps): ReactElement {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3 rounded-lg border border-border p-3.5 text-xs">
        <div>
          <span className="text-muted-foreground">Área jurídica</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.area}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Potencial estimado</span>
          <p className="mt-0.5 font-semibold text-foreground">
            {formatCaptacaoCurrency(lead.estimatedValue)}
          </p>
        </div>
        <div>
          <span className="text-muted-foreground">Telefone fictício</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.phone}</p>
        </div>
        <div>
          <span className="text-muted-foreground">WhatsApp / Preferência</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.whatsapp}</p>
        </div>
        <div>
          <span className="text-muted-foreground">E-mail fictício</span>
          <p className="mt-0.5 break-all font-medium text-foreground">{lead.email}</p>
        </div>
        <div>
          <span className="text-muted-foreground">CPF/CNPJ mascarado</span>
          <p className="mt-0.5 font-mono font-medium text-foreground">{lead.maskedDocument}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Cidade / UF</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.city}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Responsável</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.responsible}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Indicado por / Origem</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.referredBy}</p>
        </div>
        <div>
          <span className="text-muted-foreground">Próximo retorno</span>
          <p className="mt-0.5 font-medium text-foreground">{lead.nextFollowUpLabel}</p>
        </div>
        <div className="col-span-2 border-t border-border pt-2">
          <span className="text-muted-foreground">
            {`Honorários (${lead.feeModel})`}
          </span>
          <p className="mt-0.5 font-medium text-foreground">{lead.feeProposalNote}</p>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
          Resumo do caso fictício
        </h3>
        <p className="mt-1.5 rounded-lg border border-border bg-muted/30 p-3 text-xs leading-relaxed text-foreground">
          {lead.summary}
        </p>
      </div>
    </div>
  );
}
