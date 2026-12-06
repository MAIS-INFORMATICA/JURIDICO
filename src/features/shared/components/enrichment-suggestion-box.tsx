import { AlertTriangle, CheckCircle2, X } from "lucide-react";
import type { ReactElement } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type {
  EnrichmentLookupResult,
  EnrichmentSuggestedFields,
} from "@/features/shared/enrichment-adapter";

export interface EnrichmentFieldOption {
  readonly key: keyof EnrichmentSuggestedFields;
  readonly label: string;
  readonly suggestedValue: string;
  readonly currentValue: string;
}

export interface EnrichmentSuggestionBoxProps {
  readonly result: EnrichmentLookupResult | undefined;
  readonly isStale: boolean;
  readonly selectedKeys: ReadonlyArray<keyof EnrichmentSuggestedFields>;
  readonly fieldOptions: ReadonlyArray<EnrichmentFieldOption>;
  readonly onToggleKey: (key: keyof EnrichmentSuggestedFields) => void;
  readonly onApplySelected: () => void;
  readonly onDismiss: () => void;
}

function formatSuggestionTimestamp(isoTimestamp: string): string {
  const parsed = new Date(isoTimestamp);
  if (Number.isNaN(parsed.getTime())) {
    return isoTimestamp;
  }
  return parsed.toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function EnrichmentSuggestionBox({
  result,
  isStale,
  selectedKeys,
  fieldOptions,
  onToggleKey,
  onApplySelected,
  onDismiss,
}: EnrichmentSuggestionBoxProps): ReactElement | null {
  if (result === undefined) {
    return null;
  }

  if (!result.ok) {
    return (
      <div
        role="status"
        className="w-full min-w-0 rounded-md border border-amber-500/40 bg-amber-50/70 p-2.5 text-xs text-amber-950 dark:bg-amber-950/30 dark:text-amber-100"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-1.5 font-medium">
              <AlertTriangle size={14} className="shrink-0" />
              <span className="break-words">{result.source}</span>
            </div>
            <p className="break-words text-muted-foreground">{result.message}</p>
          </div>
          <Button type="button" variant="ghost" size="icon" className="h-6 w-6 shrink-0" aria-label="Fechar aviso de consulta" onClick={onDismiss}>
            <X size={14} />
          </Button>
        </div>
      </div>
    );
  }

  const formattedDate = formatSuggestionTimestamp(result.fetchedAt);

  return (
    <div
      data-stale={isStale ? "true" : "false"}
      className="w-full min-w-0 space-y-2.5 rounded-md border border-border bg-muted/40 p-3 text-xs"
    >
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0 space-y-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <CheckCircle2 size={14} className="shrink-0 text-emerald-600" />
            <span className="font-semibold break-words">{result.source}</span>
            <Badge variant={isStale ? "destructive" : "secondary"} className="text-[10px]">
              {isStale ? "Resultado vencido" : "Sugestão opcional"}
            </Badge>
          </div>
          <p className="break-words text-[11px] text-muted-foreground">
            Chave {result.queriedKey} · Consultado em {formattedDate}
          </p>
        </div>
        <Button type="button" variant="ghost" size="icon" className="h-6 w-6 shrink-0 self-end sm:self-start" aria-label="Descartar sugestão" onClick={onDismiss}>
          <X size={14} />
        </Button>
      </div>

      {isStale ? (
        <p role="status" className="break-words rounded border border-destructive/40 bg-destructive/10 p-2 text-[11px] font-medium text-destructive">
          O campo foi alterado após a consulta. Esta sugestão venceu e não pode ser aplicada; consulte novamente se desejar atualizar.
        </p>
      ) : (
        <div className="space-y-2">
          {fieldOptions.map((option) => {
            const checkboxId = `enrich-${result.kind}-${option.key}`;
            const checked = selectedKeys.includes(option.key);
            const hasManualDiff =
              option.currentValue.trim().length > 0 && option.currentValue.trim() !== option.suggestedValue;
            return (
              <label key={option.key} htmlFor={checkboxId} className="flex cursor-pointer items-start gap-2 rounded border border-border/70 bg-background p-2">
                <input
                  id={checkboxId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => { onToggleKey(option.key); }}
                  className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border border-primary accent-primary"
                />
                <span className="min-w-0 flex-1 space-y-0.5">
                  <span className="block font-medium text-foreground">{option.label}</span>
                  <span className="block break-words text-muted-foreground">{option.suggestedValue}</span>
                  {hasManualDiff && (
                    <span className="block break-words text-[11px] text-amber-700 dark:text-amber-300">
                      Atual no formulário: {option.currentValue}
                    </span>
                  )}
                </span>
              </label>
            );
          })}
          <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
            <Button type="button" variant="ghost" size="sm" className="w-full sm:w-auto" onClick={onDismiss}>
              Ignorar
            </Button>
            <Button type="button" size="sm" className="w-full sm:w-auto" disabled={selectedKeys.length === 0} onClick={onApplySelected}>
              Aplicar selecionados
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
