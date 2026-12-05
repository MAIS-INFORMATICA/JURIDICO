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
import { Textarea } from "@/components/ui/textarea";
import { CONCILIACAO_STATUSES, PROPOSAL_AUTHORS } from "@/features/conciliacao/constants";
import type { ConciliacaoStatus, ProposalAuthor } from "@/features/conciliacao/types";

export interface ProposalFormFieldsProps {
  readonly author: ProposalAuthor;
  readonly amountText: string;
  readonly installmentCondition: string;
  readonly resultingStatus: ConciliacaoStatus;
  readonly notes: string;
  readonly onAuthorChange: (author: ProposalAuthor) => void;
  readonly onAmountTextChange: (value: string) => void;
  readonly onInstallmentConditionChange: (value: string) => void;
  readonly onResultingStatusChange: (status: ConciliacaoStatus) => void;
  readonly onNotesChange: (value: string) => void;
}

function resolveAuthor(value: string): ProposalAuthor {
  return PROPOSAL_AUTHORS.find((item) => item === value) ?? "Escritório";
}

function resolveStatus(value: string): ConciliacaoStatus {
  return CONCILIACAO_STATUSES.find((item) => item === value) ?? "Proposta enviada";
}

export function ProposalFormFields({
  author,
  amountText,
  installmentCondition,
  resultingStatus,
  notes,
  onAuthorChange,
  onAmountTextChange,
  onInstallmentConditionChange,
  onResultingStatusChange,
  onNotesChange,
}: ProposalFormFieldsProps): ReactElement {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label>Proponente</Label>
          <Select
            value={author}
            onValueChange={(value) => {
              onAuthorChange(resolveAuthor(value));
            }}
          >
            <SelectTrigger aria-label="Proponente da rodada" className="w-full min-w-0 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {PROPOSAL_AUTHORS.map((item) => (
                <SelectItem key={item} value={item} className="text-xs">
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="proposal-amount">Valor da proposta (R$)</Label>
          <Input
            id="proposal-amount"
            type="number"
            min="0"
            step="any"
            className="w-full min-w-0"
            value={amountText}
            onChange={(event) => {
              onAmountTextChange(event.target.value);
            }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="min-w-0 space-y-1.5">
          <Label htmlFor="proposal-installment">Parcelamento / condição</Label>
          <Input
            id="proposal-installment"
            className="w-full min-w-0"
            placeholder="Ex.: Parcela única ou 3x mensais"
            value={installmentCondition}
            onChange={(event) => {
              onInstallmentConditionChange(event.target.value);
            }}
          />
        </div>

        <div className="min-w-0 space-y-1.5">
          <Label>Status resultante</Label>
          <Select
            value={resultingStatus}
            onValueChange={(value) => {
              onResultingStatusChange(resolveStatus(value));
            }}
          >
            <SelectTrigger
              aria-label="Status resultante da rodada"
              className="w-full min-w-0 text-xs"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CONCILIACAO_STATUSES.map((status) => (
                <SelectItem key={status} value={status} className="text-xs">
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="proposal-notes">Observações da rodada</Label>
        <Textarea
          id="proposal-notes"
          rows={3}
          className="w-full min-w-0"
          placeholder="Condições simuladas de pagamento ou justificativa..."
          value={notes}
          onChange={(event) => {
            onNotesChange(event.target.value);
          }}
        />
      </div>
    </>
  );
}
