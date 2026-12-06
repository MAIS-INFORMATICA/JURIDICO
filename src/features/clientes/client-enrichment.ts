import { useState } from "react";
import type { ClientFormValues } from "@/features/clientes/types";
import { formatCep, validateBrDocument, validateCep } from "@/features/shared/br-documents";
import type { EnrichmentFieldOption } from "@/features/shared/components/enrichment-suggestion-box";
import type {
  EnrichmentLookupResult,
  EnrichmentSuggestedFields,
} from "@/features/shared/enrichment-adapter";

export interface ValidationHint {
  readonly tone: "neutral" | "valid" | "warning";
  readonly text: string;
}

export interface EnrichmentReviewController {
  readonly result: EnrichmentLookupResult | undefined;
  readonly isStale: boolean;
  readonly selectedKeys: ReadonlyArray<keyof EnrichmentSuggestedFields>;
  readonly fieldOptions: ReadonlyArray<EnrichmentFieldOption>;
  readonly runLookup: (lookupFn: () => EnrichmentLookupResult) => void;
  readonly toggleKey: (key: keyof EnrichmentSuggestedFields) => void;
  readonly applySelected: () => void;
  readonly dismiss: () => void;
}

function formatCityAndState(city?: string, state?: string): string {
  if (city === undefined || city.length === 0) {
    return "";
  }
  return state !== undefined && state.length > 0 ? `${city} · ${state}` : city;
}

function formatSuggestedAddress(result: EnrichmentLookupResult): string | undefined {
  if (!result.ok || result.fields.addressLine === undefined) {
    return undefined;
  }
  return result.kind === "cep"
    ? `${result.fields.addressLine} · CEP ${formatCep(result.queriedKey)}`
    : result.fields.addressLine;
}

export function getValidationHintClassName(tone: ValidationHint["tone"]): string {
  if (tone === "valid") {
    return "text-[11px] font-medium text-emerald-700 dark:text-emerald-400";
  }
  if (tone === "warning") {
    return "text-[11px] font-medium text-amber-700 dark:text-amber-400";
  }
  return "text-[11px] text-muted-foreground";
}

export function getDocumentValidationHint(maskedDocument: string): ValidationHint {
  const trimmed = maskedDocument.trim();
  if (trimmed.length === 0) {
    return { tone: "neutral", text: "Validação local de CPF, CNPJ numérico ou CNPJ alfanumérico 2026." };
  }
  if (trimmed.includes("*")) {
    return { tone: "neutral", text: "Documento fictício mascarado (salvamento liberado em modo demo)." };
  }
  const check = validateBrDocument(trimmed);
  return { tone: check.valid ? "valid" : "warning", text: check.reason };
}

export function getCepValidationHint(cep: string): ValidationHint {
  const trimmed = cep.trim();
  if (trimmed.length === 0) {
    return { tone: "neutral", text: "Informe 8 dígitos para validar ou consultar CEP." };
  }
  const check = validateCep(trimmed);
  return { tone: check.valid ? "valid" : "warning", text: check.reason };
}

export function buildEnrichmentFieldOptions(
  result: EnrichmentLookupResult | undefined,
  values: ClientFormValues,
): Array<EnrichmentFieldOption> {
  if (result === undefined || !result.ok) {
    return [];
  }
  const { fields } = result;
  const addressValue = formatSuggestedAddress(result);
  const cityLabel = formatCityAndState(fields.city, fields.state);
  const candidates: ReadonlyArray<EnrichmentFieldOption> = [
    { key: "legalName", label: "Razão social", suggestedValue: fields.legalName ?? "", currentValue: values.name },
    { key: "situation", label: "Situação cadastral (observações)", suggestedValue: fields.situation ?? "", currentValue: values.notes },
    { key: "addressLine", label: "Endereço", suggestedValue: addressValue ?? "", currentValue: values.address },
    { key: "city", label: "Cidade / UF", suggestedValue: cityLabel, currentValue: values.city },
  ];
  return candidates.filter((item) => item.suggestedValue.length > 0);
}

export function applyEnrichmentSelection(
  values: ClientFormValues,
  result: EnrichmentLookupResult,
  selectedKeys: ReadonlyArray<keyof EnrichmentSuggestedFields>,
): ClientFormValues {
  if (!result.ok || selectedKeys.length === 0) {
    return values;
  }
  const { fields } = result;
  const suggestedAddress = formatSuggestedAddress(result);
  const cityLabel = formatCityAndState(fields.city, fields.state);
  return {
    ...values,
    name: selectedKeys.includes("legalName") && fields.legalName !== undefined ? fields.legalName : values.name,
    notes: selectedKeys.includes("situation") && fields.situation !== undefined ? `Situação cadastral (${result.source}): ${fields.situation}` : values.notes,
    address: selectedKeys.includes("addressLine") && suggestedAddress !== undefined ? suggestedAddress : values.address,
    city: selectedKeys.includes("city") && cityLabel.length > 0 ? cityLabel : values.city,
  };
}

export function useEnrichmentReview(
  currentNormalizedKey: string,
  values: ClientFormValues,
  onChange: (nextValues: ClientFormValues) => void,
): EnrichmentReviewController {
  const [result, setResult] = useState<EnrichmentLookupResult | undefined>();
  const [queriedKeySnapshot, setQueriedKeySnapshot] = useState("");
  const [selectedKeys, setSelectedKeys] = useState<ReadonlyArray<keyof EnrichmentSuggestedFields>>([]);
  const keyChanged = currentNormalizedKey !== queriedKeySnapshot;
  const effectiveResult = result !== undefined && !result.ok && keyChanged ? undefined : result;
  const isStale = effectiveResult !== undefined && effectiveResult.ok && keyChanged;
  return {
    result: effectiveResult,
    isStale,
    selectedKeys,
    fieldOptions: buildEnrichmentFieldOptions(effectiveResult, values),
    runLookup: (lookupFn) => {
      setResult(lookupFn());
      setQueriedKeySnapshot(currentNormalizedKey);
      setSelectedKeys([]);
    },
    toggleKey: (key) => {
      setSelectedKeys((current) => (current.includes(key) ? current.filter((item) => item !== key) : [...current, key]));
    },
    applySelected: () => {
      if (effectiveResult !== undefined && effectiveResult.ok && !isStale) {
        onChange(applyEnrichmentSelection(values, effectiveResult, selectedKeys));
        setResult(undefined);
        setSelectedKeys([]);
      }
    },
    dismiss: () => {
      setResult(undefined);
      setSelectedKeys([]);
    },
  };
}
