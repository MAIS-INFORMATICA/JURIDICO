import type { ReactElement, SyntheticEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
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
import { validateNewClauseForm } from "@/features/analise-contratos/contract-validation";
import { CLAUSE_ATTENTION_LEVELS } from "@/features/analise-contratos/types";
import type { ClauseAttentionLevel, NewContractClauseInput } from "@/features/analise-contratos/types";

export interface ContractClauseFormProps {
  readonly analysisId: string;
  readonly onAddClause: (analysisId: string, clause: NewContractClauseInput) => void;
  readonly onSubmitted: () => void;
}

function findAttentionLevel(value: string): ClauseAttentionLevel | undefined {
  return CLAUSE_ATTENTION_LEVELS.find((item) => item === value);
}

export function ContractClauseForm({
  analysisId,
  onAddClause,
  onSubmitted,
}: ContractClauseFormProps): ReactElement {
  const [title, setTitle] = useState("");
  const [attention, setAttention] = useState<ClauseAttentionLevel>("Crítico");
  const [summary, setSummary] = useState("");
  const [impact, setImpact] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: SyntheticEvent<HTMLFormElement>): void {
    event.preventDefault();
    const result = validateNewClauseForm(title, attention, summary, impact);
    if ("error" in result) {
      setError(result.error);
      return;
    }
    onAddClause(analysisId, result.clause);
    setTitle("");
    setSummary("");
    setImpact("");
    setError("");
    onSubmitted();
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5 rounded-lg border bg-muted/30 p-3 text-xs">
      <div className="min-w-0 space-y-1">
        <Label htmlFor="new-clause-title">Título da cláusula</Label>
        <Input
          id="new-clause-title"
          value={title}
          className="w-full min-w-0"
          onChange={(event) => {
            setTitle(event.target.value);
          }}
          placeholder="Ex.: Tarifa de registro duplicada"
        />
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <Label>Grau de atenção</Label>
          <Select
            value={attention}
            onValueChange={(value) => {
              const matched = findAttentionLevel(value);
              if (matched !== undefined) {
                setAttention(matched);
              }
            }}
          >
            <SelectTrigger aria-label="Grau de atenção da cláusula" className="w-full min-w-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {CLAUSE_ATTENTION_LEVELS.map((level) => (
                <SelectItem key={level} value={level}>
                  {level}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="min-w-0 space-y-1">
          <Label htmlFor="new-clause-impact">Impacto estimado (R$)</Label>
          <Input
            id="new-clause-impact"
            value={impact}
            className="w-full min-w-0 tabular-nums"
            onChange={(event) => {
              setImpact(event.target.value);
            }}
            placeholder="Ex.: 1850"
          />
        </div>
      </div>
      <div className="min-w-0 space-y-1">
        <Label htmlFor="new-clause-summary">Resumo da cláusula</Label>
        <Textarea
          id="new-clause-summary"
          rows={2}
          value={summary}
          className="w-full min-w-0"
          onChange={(event) => {
            setSummary(event.target.value);
          }}
          placeholder="Descreva o apontamento identificado em memória..."
        />
      </div>
      {error.length > 0 && <p className="font-medium text-destructive">{error}</p>}
      <Button type="submit" size="sm" className="w-full sm:w-auto">
        Salvar cláusula
      </Button>
    </form>
  );
}
