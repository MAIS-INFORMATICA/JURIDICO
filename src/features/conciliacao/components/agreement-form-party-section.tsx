import type { ReactElement } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AgreementProcessLinkField } from "@/features/conciliacao/components/agreement-process-link-field";
import type { AgreementFormDraft } from "@/features/conciliacao/components/agreement-form-types";
import { CONCILIACAO_AREAS, CONCILIACAO_STATUSES } from "@/features/conciliacao/constants";
import type { ConciliacaoStatus } from "@/features/conciliacao/types";
import type { LegalProcess } from "@/features/processos/types";
import type { AreaJuridica } from "@/features/shared/types";

export interface AgreementFormSectionProps {
  readonly draft: AgreementFormDraft;
  readonly officeProcesses?: ReadonlyArray<LegalProcess> | undefined;
  readonly onChange: (patch: Partial<AgreementFormDraft>) => void;
}

function resolveArea(value: string): AreaJuridica {
  return CONCILIACAO_AREAS.find((item) => item === value) ?? "Direito bancário";
}

function resolveStatus(value: string): ConciliacaoStatus {
  return CONCILIACAO_STATUSES.find((item) => item === value) ?? "Em negociação";
}

export function AgreementFormPartySection({
  draft,
  officeProcesses = [],
  onChange,
}: AgreementFormSectionProps): ReactElement {
  return (
    <fieldset className="min-w-0 space-y-3 rounded-lg border border-border p-3 sm:p-3.5">
      <legend className="px-1 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
        1. Partes e processo vinculado
      </legend>

      <AgreementProcessLinkField
        officeProcesses={officeProcesses}
        draft={draft}
        onChange={onChange}
      />

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-client">Cliente fictício</Label>
          <Input
            id="agr-client"
            className="w-full min-w-0"
            placeholder="Ex.: Mariana Lopes Silva"
            value={draft.clientName}
            onChange={(event) => {
              onChange({ clientName: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-process">Número CNJ / processo</Label>
          <Input
            id="agr-process"
            className="w-full min-w-0"
            placeholder="1002345-67.2026.8.26.0100"
            value={draft.processNumber}
            onChange={(event) => {
              onChange({
                processNumber: event.target.value,
                processId: "",
                clientId: "",
              });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-opposing">Parte contrária</Label>
          <Input
            id="agr-opposing"
            className="w-full min-w-0"
            placeholder="Ex.: Banco Atlântico S.A. (fictício)"
            value={draft.opposingParty}
            onChange={(event) => {
              onChange({ opposingParty: event.target.value });
            }}
          />
        </div>
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="agr-responsible">Responsável</Label>
          <Input
            id="agr-responsible"
            className="w-full min-w-0"
            placeholder="Ex.: Dra. Camila Duarte"
            value={draft.responsible}
            onChange={(event) => {
              onChange({ responsible: event.target.value });
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label>Área jurídica</Label>
          <Select value={draft.area} onValueChange={(value) => { onChange({ area: resolveArea(value) }); }}>
            <SelectTrigger aria-label="Área jurídica da negociação" className="w-full min-w-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONCILIACAO_AREAS.map((item) => (
                <SelectItem key={item} value={item} className="text-xs">{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label>Status da negociação</Label>
          <Select value={draft.status} onValueChange={(value) => { onChange({ status: resolveStatus(value) }); }}>
            <SelectTrigger aria-label="Status da negociação" className="w-full min-w-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONCILIACAO_STATUSES.map((item) => (
                <SelectItem key={item} value={item} className="text-xs">{item}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
    </fieldset>
  );
}
