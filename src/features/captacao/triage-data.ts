import type { DuplicateLookupTarget, LeadCaptacao } from "@/features/captacao/types";
import type { AreaJuridica } from "@/features/shared/types";

const PREV_BASE_CHECKLIST: ReadonlyArray<string> = [
  "Conferir CNIS e vínculos contributivos",
  "Validar documento de identificação e procuração",
  "Verificar histórico de requerimento ou indeferimento INSS",
];

const BANCARIO_BASE_CHECKLIST: ReadonlyArray<string> = [
  "Validar documento pessoal e comprovante de residência",
  "Solicitar contrato bancário e extratos completos",
  "Verificar viabilidade de tutela ou suspensão de descontos",
];

const CONNECTOR_TOKENS = new Set(["da", "das", "de", "do", "dos", "e"]);
const GENERIC_DIGITS = new Set(["11990000000", "00000000", "00000000000"]);
const GENERIC_EMAILS = new Set(["contato.ficticio@exemplo.test", "nome.ficticio@exemplo.test"]);
const GENERIC_DOC_DIGITS = new Set(["000000", "123456"]);

export function normalizeTriageText(value: string): string {
  return value
    .normalize("NFD")
    .replaceAll(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replaceAll(/\s+/gu, " ")
    .trim();
}

function extractSignificantDigits(value: string): string {
  const digits = value.replaceAll(/\D/gu, "");
  return digits.length < 8 || GENERIC_DIGITS.has(digits) ? "" : digits;
}

function extractDocumentDigits(value: string): string {
  const digits = value.replaceAll(/\D/gu, "");
  return digits.length < 6 || GENERIC_DOC_DIGITS.has(digits) ? "" : digits;
}

function splitNameTokens(name: string): ReadonlyArray<string> {
  return normalizeTriageText(name)
    .split(" ")
    .filter((token) => token.length >= 3 && !CONNECTOR_TOKENS.has(token));
}

function isSimilarLeadName(leftName: string, rightName: string): boolean {
  const left = normalizeTriageText(leftName);
  const right = normalizeTriageText(rightName);
  if (left.length < 4 || right.length < 4) {
    return false;
  }
  if (left === right) {
    return true;
  }
  if (left.length >= 6 && right.length >= 6 && (left.includes(right) || right.includes(left))) {
    return true;
  }
  const leftTokens = splitNameTokens(leftName);
  const rightTokens = new Set(splitNameTokens(rightName));
  return leftTokens.filter((token) => rightTokens.has(token)).length >= 2;
}

export function evaluateDuplicateReasons(
  target: DuplicateLookupTarget,
  candidate: LeadCaptacao,
): ReadonlyArray<string> {
  const reasons: Array<string> = [];
  const phone = extractSignificantDigits(target.phone);
  const whatsapp = extractSignificantDigits(target.whatsapp ?? "");
  const cPhone = extractSignificantDigits(candidate.phone);
  const cWhatsapp = extractSignificantDigits(candidate.whatsapp);
  const phoneMatch =
    (phone.length > 0 && (phone === cPhone || phone === cWhatsapp)) ||
    (whatsapp.length > 0 && (whatsapp === cPhone || whatsapp === cWhatsapp));
  if (phoneMatch) {
    reasons.push("Telefone/WhatsApp coincidente");
  }

  const email = normalizeTriageText(target.email ?? "");
  if (email.length > 0 && !GENERIC_EMAILS.has(email) && email === normalizeTriageText(candidate.email)) {
    reasons.push("E-mail coincidente");
  }

  const doc = extractDocumentDigits(target.maskedDocument ?? "");
  if (doc.length > 0 && doc === extractDocumentDigits(candidate.maskedDocument)) {
    reasons.push("Documento mascarado coincidente");
  }
  if (isSimilarLeadName(target.name, candidate.name)) {
    reasons.push("Nome similar");
  }
  return reasons;
}

export function buildAreaChecklistLabels(
  area: AreaJuridica,
  subject: string,
): ReadonlyArray<string> {
  if (area === "Direito previdenciário") {
    const items = [...PREV_BASE_CHECKLIST];
    if (subject.includes("incapacidade") || subject.includes("auxilio") || subject.includes("pericia")) {
      items.push("Organizar laudos médicos e atestados recentes");
    }
    if (subject.includes("rural")) {
      items.push("Conferir autodeclaração rural e provas documentais");
    }
    if (subject.includes("pensao")) {
      items.push("Verificar certidões de dependência e óbito");
    }
    if (subject.includes("especial")) {
      items.push("Revisar PPP e LTCAT do período especial");
    }
    return items;
  }
  const items = [...BANCARIO_BASE_CHECKLIST];
  if (subject.includes("consignado") || subject.includes("margem") || subject.includes("cartao")) {
    items.push("Conferir histórico de descontos em folha ou RMC");
  }
  if (subject.includes("tarifa") || subject.includes("debito") || subject.includes("juros")) {
    items.push("Apurar lançamentos contestados dos últimos 24 meses");
  }
  return items;
}
