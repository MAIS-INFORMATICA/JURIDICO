import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { LeadFormDraft } from "@/features/captacao/components/lead-form-types";

export interface LeadFormSectionProps {
  readonly draft: LeadFormDraft;
  readonly onChange: (patch: Partial<LeadFormDraft>) => void;
}

export function LeadFormContactSection({
  draft,
  onChange,
}: LeadFormSectionProps): ReactElement {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3 sm:p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        1. Dados de contato fictícios
      </legend>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-name">Nome fictício</Label>
          <Input
            id="lead-name"
            className="w-full min-w-0"
            placeholder="Ex.: Mariana Lopes Silva"
            value={draft.name}
            onChange={(event) => {
              onChange({ name: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-document">CPF/CNPJ mascarado</Label>
          <Input
            id="lead-document"
            className="w-full min-w-0"
            placeholder="***.123.456-**"
            value={draft.maskedDocument}
            onChange={(event) => {
              onChange({ maskedDocument: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-phone">Telefone fictício</Label>
          <Input
            id="lead-phone"
            className="w-full min-w-0"
            placeholder="(11) 99000-0000"
            value={draft.phone}
            onChange={(event) => {
              onChange({ phone: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-whatsapp">WhatsApp / Preferência</Label>
          <Input
            id="lead-whatsapp"
            className="w-full min-w-0"
            placeholder="(11) 99000-0000 · Manhã"
            value={draft.whatsapp}
            onChange={(event) => {
              onChange({ whatsapp: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-email">E-mail fictício</Label>
          <Input
            id="lead-email"
            type="email"
            className="w-full min-w-0"
            placeholder="nome.ficticio@exemplo.test"
            value={draft.email}
            onChange={(event) => {
              onChange({ email: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="lead-city">Cidade / UF</Label>
          <Input
            id="lead-city"
            className="w-full min-w-0"
            placeholder="São Paulo/SP"
            value={draft.city}
            onChange={(event) => {
              onChange({ city: event.target.value });
            }}
          />
        </div>
      </div>
    </fieldset>
  );
}
