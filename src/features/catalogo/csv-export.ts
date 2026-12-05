export type CsvCellValue = string | number | boolean | null | undefined;

const FORMULA_INJECTION_PREFIX_PATTERN = /^[=+\-@\t\r]/u;
const RFC4180_NEEDS_QUOTES_PATTERN = /[",\r\n]/u;

function toRawCellString(value: CsvCellValue): string {
  if (value === null || value === undefined) {
    return "";
  }
  return String(value);
}

function neutralizeFormulaInjection(raw: string): string {
  if (FORMULA_INJECTION_PREFIX_PATTERN.test(raw)) {
    return `'${raw}`;
  }
  return raw;
}

export function escapeCsvCell(value: CsvCellValue): string {
  const safeText = neutralizeFormulaInjection(toRawCellString(value));
  if (!RFC4180_NEEDS_QUOTES_PATTERN.test(safeText)) {
    return safeText;
  }
  const doubledQuotes = safeText.replaceAll('"', '""');
  return `"${doubledQuotes}"`;
}

export function serializeCsvSafe(
  headers: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<CsvCellValue>>,
): string {
  if (headers.length === 0 && rows.length === 0) {
    return "";
  }
  const headerLine = headers.map((header) => escapeCsvCell(header)).join(",");
  const rowLines = rows.map((row) => row.map((cell) => escapeCsvCell(cell)).join(","));
  return [headerLine, ...rowLines].join("\r\n");
}
