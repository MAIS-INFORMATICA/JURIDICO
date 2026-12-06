import { Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getCepValidationHint,
  getValidationHintClassName,
  useEnrichmentReview,
} from "@/features/clientes/client-enrichment";
import type { ClientFormValues } from "@/features/clientes/types";
import { cleanCep } from "@/features/shared/br-documents";
import { EnrichmentSuggestionBox } from "@/features/shared/components/enrichment-suggestion-box";
import { lookupCepEnrichment } from "@/features/shared/enrichment-adapter";

export interface ClientCepFieldProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientCepField({ values, onChange }: ClientCepFieldProps): ReactElement {
  const cepValue = values.cep ?? "";
  const normalizedKey = cleanCep(cepValue);
  const hint = getCepValidationHint(cepValue);
  const review = useEnrichmentReview(normalizedKey, values, onChange);

  return (
    <div className="min-w-0 space-y-2">
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="client-cep">CEP</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="client-cep"
            className="w-full min-w-0 flex-1"
            value={cepValue}
            placeholder="01310-200"
            onChange={(event) => {
              onChange({ ...values, cep: event.target.value });
            }}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full shrink-0 sm:w-auto"
            onClick={() => {
              review.runLookup(() => lookupCepEnrichment(cepValue));
            }}
          >
            <Search size={14} className="shrink-0" />
            <span>Consultar CEP</span>
          </Button>
        </div>
        <p className={`break-words ${getValidationHintClassName(hint.tone)}`}>{hint.text}</p>
      </div>

      <EnrichmentSuggestionBox
        result={review.result}
        isStale={review.isStale}
        selectedKeys={review.selectedKeys}
        fieldOptions={review.fieldOptions}
        onToggleKey={review.toggleKey}
        onApplySelected={review.applySelected}
        onDismiss={review.dismiss}
      />
    </div>
  );
}
