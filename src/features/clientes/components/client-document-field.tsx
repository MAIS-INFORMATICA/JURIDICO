import { Search } from "lucide-react";
import type { ReactElement } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getDocumentValidationHint,
  getValidationHintClassName,
  useEnrichmentReview,
} from "@/features/clientes/client-enrichment";
import type { ClientFormValues } from "@/features/clientes/types";
import { normalizeCnpjCode } from "@/features/shared/br-documents";
import { EnrichmentSuggestionBox } from "@/features/shared/components/enrichment-suggestion-box";
import { lookupCnpjEnrichment } from "@/features/shared/enrichment-adapter";

export interface ClientDocumentFieldProps {
  readonly values: ClientFormValues;
  readonly onChange: (nextValues: ClientFormValues) => void;
}

export function ClientDocumentField({ values, onChange }: ClientDocumentFieldProps): ReactElement {
  const normalizedKey = normalizeCnpjCode(values.maskedDocument);
  const hint = getDocumentValidationHint(values.maskedDocument);
  const review = useEnrichmentReview(normalizedKey, values, onChange);

  return (
    <div className="min-w-0 space-y-2">
      <div className="min-w-0 space-y-1.5">
        <Label htmlFor="client-doc">CPF/CNPJ mascarado (fictício)</Label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="client-doc"
            className="w-full min-w-0 flex-1"
            value={values.maskedDocument}
            placeholder="CPF, CNPJ numérico ou CNPJ 2026 (ex.: 12.ABC.345/01DE-35)"
            onChange={(event) => {
              onChange({ ...values, maskedDocument: event.target.value });
            }}
          />
          <Button
            type="button"
            variant="outline"
            className="w-full shrink-0 sm:w-auto"
            onClick={() => {
              review.runLookup(() => lookupCnpjEnrichment(values.maskedDocument));
            }}
          >
            <Search size={14} className="shrink-0" />
            <span>Consultar CNPJ</span>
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
