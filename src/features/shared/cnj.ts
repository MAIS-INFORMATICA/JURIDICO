const CNJ_DIGIT_COUNT = 20;
const CNJ_UNMASKED_PATTERN = /^\d{20}$/u;
const CNJ_MASKED_PATTERN = /^\d{7}-\d{2}\.\d{4}\.\d\.\d{2}\.\d{4}$/u;
const NON_DIGIT_PATTERN = /\D/gu;
const CNJ_MODULO = 97n;
const CNJ_CHECK_BASE = 98n;

export function stripCnjDigits(value: string): string {
  return value.replaceAll(NON_DIGIT_PATTERN, "");
}

export function formatCnjNumber(value: string): string {
  const digits = stripCnjDigits(value);
  if (digits.length !== CNJ_DIGIT_COUNT) {
    return digits;
  }
  const sequential = digits.slice(0, 7);
  const checkDigits = digits.slice(7, 9);
  const year = digits.slice(9, 13);
  const segment = digits.slice(13, 14);
  const court = digits.slice(14, 16);
  const origin = digits.slice(16, 20);
  return `${sequential}-${checkDigits}.${year}.${segment}.${court}.${origin}`;
}

export function validateCnjNumber(value: string): boolean {
  const trimmed = value.trim();
  const hasValidFormat = CNJ_UNMASKED_PATTERN.test(trimmed) || CNJ_MASKED_PATTERN.test(trimmed);
  if (!hasValidFormat) {
    return false;
  }
  const digits = stripCnjDigits(trimmed);
  if (digits.length !== CNJ_DIGIT_COUNT) {
    return false;
  }
  const sequential = digits.slice(0, 7);
  const checkDigits = digits.slice(7, 9);
  const remainderParts = digits.slice(9, 20);
  const baseValue = BigInt(`${sequential}${remainderParts}00`);
  const expectedCheck = CNJ_CHECK_BASE - (baseValue % CNJ_MODULO);
  return BigInt(checkDigits) === expectedCheck;
}
