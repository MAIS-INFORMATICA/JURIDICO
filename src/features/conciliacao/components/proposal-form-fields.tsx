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
<<<<<<< HEAD
import { CONCILIACAO_STATUSES, PROPOSAL_AUTHORS } from "@/features/conciliacao/constants";
import type { ConciliacaoStatus, ProposalAuthor } from "@/features/conciliacao/types";
=======
import type { ConciliacaoStatus, ProposalAuthor } from "@/features/conciliacao/types";
import { CONCILIACAO_STATUSES, PROPOSAL_AUTHORS } from "@/features/conciliacao/utils";
>>>>>>> feat/estrutura-e-telas-front

export interface ProposalFormFieldsProps {
  readonly author: ProposalAuthor;
  readonly amountText: string;
<<<<<<< HEAD
  readonly installmentCondition: string;
=======
>>>>>>> feat/estrutura-e-telas-front
  readonly resultingStatus: ConciliacaoStatus;
  readonly notes: string;
  readonly onAuthorChange: (author: ProposalAuthor) => void;
  readonly onAmountTextChange: (value: string) => void;
<<<<<<< HEAD
  readonly onInstallmentConditionChange: (value: string) => void;
=======
>>>>>>> feat/estrutura-e-telas-front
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
<<<<<<< HEAD
  installmentCondition,
=======
>>>>>>> feat/estrutura-e-telas-front
  resultingStatus,
  notes,
  onAuthorChange,
  onAmountTextChange,
<<<<<<< HEAD
  onInstallmentConditionChange,
=======
>>>>>>> feat/estrutura-e-telas-front
  onResultingStatusChange,
  onNotesChange,
}: ProposalFormFieldsProps): ReactElement {
  return (
    <>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label>Proponente</Label>
          <Select
            value={author}
            onValueChange={(value) => {
              onAuthorChange(resolveAuthor(value));
            }}
          >
            <SelectTrigger aria-label="Proponente da rodada" className="text-xs">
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

        <div className="space-y-1.5">
          <Label htmlFor="proposal-amount">Valor da proposta (R$)</Label>
          <Input
            id="proposal-amount"
            type="number"
            min="0"
            step="any"
            value={amountText}
            onChange={(event) => {
              onAmountTextChange(event.target.value);
            }}
          />
        </div>
      </div>

<<<<<<< HEAD
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="proposal-installment">Parcelamento / condição</Label>
          <Input
            id="proposal-installment"
            placeholder="Ex.: Parcela única ou 3x mensais"
            value={installmentCondition}
            onChange={(event) => {
              onInstallmentConditionChange(event.target.value);
            }}
          />
        </div>

        <div className="space-y-1.5">
          <Label>Status resultante</Label>
          <Select
            value={resultingStatus}
            onValueChange={(value) => {
              onResultingStatusChange(resolveStatus(value));
            }}
          >
            <SelectTrigger aria-label="Status resultante da rodada" className="text-xs">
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
=======
      <div className="space-y-1.5">
        <Label>Status resultante</Label>
        <Select
          value={resultingStatus}
          onValueChange={(value) => {
            onResultingStatusChange(resolveStatus(value));
          }}
        >
          <SelectTrigger aria-label="Status resultante da rodada" className="text-xs">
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
>>>>>>> feat/estrutura-e-telas-front
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="proposal-notes">Observações da rodada</Label>
        <Textarea
          id="proposal-notes"
          rows={3}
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
