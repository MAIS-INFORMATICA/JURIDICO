import {
  formatCep,
  formatCnpj,
  normalizeCnpjCode,
  validateCep,
  validateCnpj,
} from "@/features/shared/br-documents";

export type EnrichmentSource = "BrasilAPI (simulação)" | "ViaCEP (simulação)";
export type EnrichmentKind = "cnpj" | "cep";
export type EnrichmentErrorCode = "invalid-key" | "not-found" | "unavailable";

export interface EnrichmentSuggestedFields {
  readonly legalName?: string;
  readonly situation?: string;
  readonly addressLine?: string;
  readonly city?: string;
  readonly state?: string;
}

export interface EnrichmentLookupOptions {
  readonly simulateUnavailable?: boolean;
  readonly now?: Date;
}

export interface EnrichmentLookupSuccess {
  readonly ok: true;
  readonly kind: EnrichmentKind;
  readonly source: EnrichmentSource;
  readonly fetchedAt: string;
  readonly queriedKey: string;
  readonly fields: EnrichmentSuggestedFields;
}

export interface EnrichmentLookupFailure {
  readonly ok: false;
  readonly kind: EnrichmentKind;
  readonly source: EnrichmentSource;
  readonly fetchedAt: string;
  readonly queriedKey: string;
  readonly errorCode: EnrichmentErrorCode;
  readonly message: string;
}

export type EnrichmentLookupResult = EnrichmentLookupSuccess | EnrichmentLookupFailure;

const DEMO_CNPJ_FIXTURES = new Map<string, EnrichmentSuggestedFields>([
  ["11222333000181", { legalName: "Comercial Paulista Demonstrativa Ltda", situation: "Ativa (simulação)", addressLine: "Av. Brigadeiro Faria Lima, 2100 · Jardim Paulistano", city: "São Paulo", state: "SP" }],
  ["11444777000161", { legalName: "Agropecuária Cerrado Sul S/A (fictícia)", situation: "Ativa (simulação)", addressLine: "Quadra 104 Sul, Av. LO 01, Lote 12", city: "Palmas", state: "TO" }],
  ["12ABC34501DE35", { legalName: "Inovação Digital 2026 Ltda (simulação)", situation: "Ativa (simulação)", addressLine: "Rua da Consolação, 930 · Consolação", city: "São Paulo", state: "SP" }],
  ["A1B2C3D4000193", { legalName: "Cerrado Tech Jurídica Ltda (simulação)", situation: "Ativa (simulação)", addressLine: "Av. Teotônio Segurado, 402 · Plano Diretor", city: "Palmas", state: "TO" }],
]);

const DEMO_CEP_FIXTURES = new Map<string, EnrichmentSuggestedFields>([
  ["01310200", { addressLine: "Av. Paulista, 1500 · Bela Vista", city: "São Paulo", state: "SP" }],
  ["77001090", { addressLine: "Quadra ACSU SO 10 · Plano Diretor Sul", city: "Palmas", state: "TO" }],
  ["01001000", { addressLine: "Praça da Sé · Sé", city: "São Paulo", state: "SP" }],
]);

interface LookupSpec {
  readonly kind: EnrichmentKind;
  readonly source: EnrichmentSource;
  readonly valid: boolean;
  readonly normalizedKey: string;
  readonly formattedKey: string;
  readonly unavailableKey: string;
  readonly fixtures: ReadonlyMap<string, EnrichmentSuggestedFields>;
  readonly invalidMessage: string;
  readonly notFoundMessage: string;
}

function runDemoLookup(spec: LookupSpec, options?: EnrichmentLookupOptions): EnrichmentLookupResult {
  const fetchedAt = (options?.now ?? new Date()).toISOString();
  if (!spec.valid) {
    return { ok: false, kind: spec.kind, source: spec.source, fetchedAt, queriedKey: spec.normalizedKey, errorCode: "invalid-key", message: spec.invalidMessage };
  }
  if (options?.simulateUnavailable === true || spec.normalizedKey === spec.unavailableKey) {
    return { ok: false, kind: spec.kind, source: spec.source, fetchedAt, queriedKey: spec.formattedKey, errorCode: "unavailable", message: `${spec.source} indisponível no momento. Continue preenchendo manualmente.` };
  }
  const match = spec.fixtures.get(spec.normalizedKey);
  if (match === undefined) {
    return { ok: false, kind: spec.kind, source: spec.source, fetchedAt, queriedKey: spec.formattedKey, errorCode: "not-found", message: spec.notFoundMessage };
  }
  return { ok: true, kind: spec.kind, source: spec.source, fetchedAt, queriedKey: spec.formattedKey, fields: match };
}

export function lookupCnpjEnrichment(cnpjInput: string, options?: EnrichmentLookupOptions): EnrichmentLookupResult {
  const normalized = normalizeCnpjCode(cnpjInput);
  return runDemoLookup(
    {
      kind: "cnpj",
      source: "BrasilAPI (simulação)",
      valid: validateCnpj(cnpjInput),
      normalizedKey: normalized,
      formattedKey: formatCnpj(normalized),
      unavailableKey: "99999999000191",
      fixtures: DEMO_CNPJ_FIXTURES,
      invalidMessage: "Informe um CNPJ numérico ou alfanumérico 2026 válido para consultar.",
      notFoundMessage: "CNPJ não encontrado na base demonstrativa local. O salvamento segue liberado.",
    },
    options,
  );
}

export function lookupCepEnrichment(cepInput: string, options?: EnrichmentLookupOptions): EnrichmentLookupResult {
  const cepCheck = validateCep(cepInput);
  return runDemoLookup(
    {
      kind: "cep",
      source: "ViaCEP (simulação)",
      valid: cepCheck.valid,
      normalizedKey: cepCheck.normalized,
      formattedKey: formatCep(cepCheck.normalized),
      unavailableKey: "99999999",
      fixtures: DEMO_CEP_FIXTURES,
      invalidMessage: "Informe um CEP válido com 8 dígitos para consultar.",
      notFoundMessage: "CEP não encontrado na base demonstrativa local. O salvamento segue liberado.",
    },
    options,
  );
}
