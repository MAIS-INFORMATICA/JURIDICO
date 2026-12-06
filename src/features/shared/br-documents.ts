const CPF_DIGIT_COUNT = 11;
const CNPJ_LENGTH = 14;
const CEP_DIGIT_COUNT = 8;
const ASCII_ZERO = 48;

const CPF_ALLOWED_PATTERN = /^[\d.\-\s]+$/u;
const CPF_REPEATED_PATTERN = /^(\d)\1{10}$/u;
const CNPJ_ALLOWED_PATTERN = /^[\dA-Za-z.\-/\s]+$/u;
const CNPJ_NORMALIZED_PATTERN = /^[0-9A-Z]{12}\d{2}$/u;
const CNPJ_REPEATED_PATTERN = /^([0-9A-Z])\1{13}$/u;
const CNPJ_ALPHA_PATTERN = /[A-Z]/u;
const CEP_ALLOWED_PATTERN = /^[\d.\-\s]+$/u;
const CEP_REPEATED_PATTERN = /^0{8}$/u;
const CEP_IN_TEXT_PATTERN = /\b(\d{5})-?(\d{3})\b/u;
const NON_DIGITS_PATTERN = /\D/gu;
const CNPJ_SEPARATORS_PATTERN = /[.\-/\s]/gu;

const CPF_FIRST_WEIGHTS: ReadonlyArray<number> = [10, 9, 8, 7, 6, 5, 4, 3, 2];
const CPF_SECOND_WEIGHTS: ReadonlyArray<number> = [11, 10, 9, 8, 7, 6, 5, 4, 3, 2];
const CNPJ_FIRST_WEIGHTS: ReadonlyArray<number> = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
const CNPJ_SECOND_WEIGHTS: ReadonlyArray<number> = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];

export type BrDocumentKind = "cpf" | "cnpj-numeric" | "cnpj-alphanumeric" | "unknown";

export interface BrDocumentValidation {
  readonly valid: boolean;
  readonly kind: BrDocumentKind;
  readonly normalized: string;
  readonly formatted: string;
  readonly reason: string;
}

export interface CepValidation {
  readonly valid: boolean;
  readonly normalized: string;
  readonly formatted: string;
  readonly reason: string;
}

function computeWeightedMod11(value: string, weights: ReadonlyArray<number>): number {
  let sum = 0;
  for (let index = 0; index < weights.length; index += 1) {
    sum += ((value.codePointAt(index) ?? ASCII_ZERO) - ASCII_ZERO) * (weights[index] ?? 0);
  }
  const remainder = sum % 11;
  return remainder < 2 ? 0 : 11 - remainder;
}

export function stripDocumentDigits(value: string): string {
  return value.replaceAll(NON_DIGITS_PATTERN, "");
}

export function normalizeCnpjCode(value: string): string {
  return value.trim().toUpperCase().replaceAll(CNPJ_SEPARATORS_PATTERN, "");
}

export function validateCpf(value: string): boolean {
  const trimmed = value.trim();
  if (!CPF_ALLOWED_PATTERN.test(trimmed)) {
    return false;
  }
  const digits = stripDocumentDigits(trimmed);
  if (digits.length !== CPF_DIGIT_COUNT || CPF_REPEATED_PATTERN.test(digits)) {
    return false;
  }
  const firstDv = computeWeightedMod11(digits, CPF_FIRST_WEIGHTS);
  const secondDv = computeWeightedMod11(digits, CPF_SECOND_WEIGHTS);
  return Number(digits[9]) === firstDv && Number(digits[10]) === secondDv;
}

export function formatCpf(value: string): string {
  const digits = stripDocumentDigits(value);
  return digits.length === CPF_DIGIT_COUNT
    ? `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9, 11)}`
    : value.trim();
}

export function validateCnpj(value: string): boolean {
  const trimmed = value.trim();
  if (!CNPJ_ALLOWED_PATTERN.test(trimmed)) {
    return false;
  }
  const normalized = normalizeCnpjCode(trimmed);
  if (!CNPJ_NORMALIZED_PATTERN.test(normalized) || CNPJ_REPEATED_PATTERN.test(normalized)) {
    return false;
  }
  const firstDv = computeWeightedMod11(normalized, CNPJ_FIRST_WEIGHTS);
  const secondDv = computeWeightedMod11(normalized, CNPJ_SECOND_WEIGHTS);
  return Number(normalized[12]) === firstDv && Number(normalized[13]) === secondDv;
}

export function formatCnpj(value: string): string {
  const normalized = normalizeCnpjCode(value);
  if (normalized.length !== CNPJ_LENGTH || !CNPJ_NORMALIZED_PATTERN.test(normalized)) {
    return value.trim();
  }
  return `${normalized.slice(0, 2)}.${normalized.slice(2, 5)}.${normalized.slice(5, 8)}/${normalized.slice(8, 12)}-${normalized.slice(12, 14)}`;
}

export function cleanCep(value: string): string {
  return stripDocumentDigits(value);
}

export function formatCep(value: string): string {
  const digits = cleanCep(value);
  return digits.length === CEP_DIGIT_COUNT ? `${digits.slice(0, 5)}-${digits.slice(5, 8)}` : value.trim();
}

export function extractCepFromText(value: string): string {
  const matched = CEP_IN_TEXT_PATTERN.exec(value);
  return matched === null ? "" : `${matched[1]}-${matched[2]}`;
}

export function validateCep(value: string): CepValidation {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { valid: false, normalized: "", formatted: "", reason: "CEP não informado." };
  }
  const normalized = cleanCep(trimmed);
  const valid =
    CEP_ALLOWED_PATTERN.test(trimmed) && normalized.length === CEP_DIGIT_COUNT && !CEP_REPEATED_PATTERN.test(normalized);
  const reason = valid ? "CEP válido (8 dígitos)." : "CEP deve ter 8 dígitos numéricos válidos.";
  return { valid, normalized, formatted: valid ? formatCep(normalized) : trimmed, reason };
}

export function validateBrDocument(value: string): BrDocumentValidation {
  const trimmed = value.trim();
  if (trimmed.length === 0) {
    return { valid: false, kind: "unknown", normalized: "", formatted: "", reason: "Documento não informado." };
  }
  if (trimmed.includes("*")) {
    const reason = "Documento fictício mascarado (sem validação de dígito).";
    return { valid: false, kind: "unknown", normalized: "", formatted: trimmed, reason };
  }
  const normalizedCnpj = normalizeCnpjCode(trimmed);
  if (/[A-Za-z/]/u.test(trimmed) || normalizedCnpj.length > CPF_DIGIT_COUNT) {
    const kind: BrDocumentKind = CNPJ_ALPHA_PATTERN.test(normalizedCnpj.slice(0, 12))
      ? "cnpj-alphanumeric"
      : "cnpj-numeric";
    const valid = validateCnpj(trimmed);
    const label = kind === "cnpj-alphanumeric" ? "CNPJ alfanumérico (2026)" : "CNPJ numérico";
    const reason = valid ? `${label} válido localmente.` : `${label} com dígito ou formato inválido.`;
    return { valid, kind, normalized: normalizedCnpj, formatted: valid ? formatCnpj(normalizedCnpj) : trimmed, reason };
  }
  const digits = stripDocumentDigits(trimmed);
  const validCpf = validateCpf(trimmed);
  const reason = validCpf ? "CPF válido localmente." : "CPF com dígito ou formato inválido.";
  return { valid: validCpf, kind: "cpf", normalized: digits, formatted: validCpf ? formatCpf(digits) : trimmed, reason };
}
