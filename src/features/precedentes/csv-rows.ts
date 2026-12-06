const CORRUPTED_ENCODING_CHAR = "\uFFFD";
const UTF8_BOM = "\uFEFF";

export interface ParsedCsvGrid {
  readonly ok: true;
  readonly rows: ReadonlyArray<ReadonlyArray<string>>;
}

export interface ParsedCsvGridError {
  readonly ok: false;
  readonly error: string;
}

export function detectCsvDelimiter(headerLine: string): "," | ";" {
  let inQuotes = false;
  let commaCount = 0;
  let semicolonCount = 0;

  for (let index = 0; index < headerLine.length; index += 1) {
    const char = headerLine[index];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (!inQuotes && char === ",") {
      commaCount += 1;
    } else if (!inQuotes && char === ";") {
      semicolonCount += 1;
    }
  }

  return semicolonCount >= commaCount ? ";" : ",";
}

function finalizeCsvRow(
  rows: Array<ReadonlyArray<string>>,
  currentRow: Array<string>,
  currentCell: string,
): void {
  const completedRow = [...currentRow, currentCell.trim()];
  const hasContent = completedRow.some((cell) => cell.length > 0);
  if (hasContent) {
    rows.push(completedRow);
  }
}

export function parseCsvGrid(rawCsv: string): ParsedCsvGrid | ParsedCsvGridError {
  const withoutBom = rawCsv.startsWith(UTF8_BOM) ? rawCsv.slice(1) : rawCsv;
  const normalizedText = withoutBom.normalize("NFC");

  if (normalizedText.includes(CORRUPTED_ENCODING_CHAR)) {
    return {
      ok: false,
      error: "Codificação inválida no CSV (esperado UTF-8 válido sem caracteres corrompidos).",
    };
  }

  const unifiedLines = normalizedText.replaceAll("\r\n", "\n").replaceAll("\r", "\n");
  const trimmed = unifiedLines.trim();
  if (trimmed.length === 0) {
    return { ok: false, error: "Arquivo CSV vazio." };
  }

  const firstNewline = unifiedLines.indexOf("\n");
  const headerSlice = firstNewline === -1 ? unifiedLines : unifiedLines.slice(0, firstNewline);
  const delimiter = detectCsvDelimiter(headerSlice);

  const rows: Array<ReadonlyArray<string>> = [];
  let currentRow: Array<string> = [];
  let currentCell = "";
  let inQuotes = false;

  for (let index = 0; index < unifiedLines.length; index += 1) {
    const char = unifiedLines[index];
    const nextChar = unifiedLines[index + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentCell += '"';
        index += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (!inQuotes && char === delimiter) {
      currentRow.push(currentCell.trim());
      currentCell = "";
    } else if (!inQuotes && char === "\n") {
      finalizeCsvRow(rows, currentRow, currentCell);
      currentRow = [];
      currentCell = "";
    } else if (char !== undefined) {
      currentCell += char;
    }
  }

  if (inQuotes) {
    return { ok: false, error: "CSV malformado: aspas não fechadas." };
  }

  finalizeCsvRow(rows, currentRow, currentCell);
  return { ok: true, rows };
}
