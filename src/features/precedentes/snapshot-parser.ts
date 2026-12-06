import { parseCsvGrid } from "@/features/precedentes/csv-rows";
import { resolveColumnIndices } from "@/features/precedentes/snapshot-columns";
import type { PrecedentColumnIndices } from "@/features/precedentes/snapshot-columns";
import {
  mapSituation,
  mapSpecies,
  normalizeOfficialUrl,
  normalizeSourceDate,
  normalizeThemeNumber,
} from "@/features/precedentes/snapshot-normalizers";
import type { PrecedentItem, PrecedentSnapshotResult } from "@/features/precedentes/types";

function readCell(row: ReadonlyArray<string>, columnIndex: number): string {
  return (row[columnIndex] ?? "").trim();
}

function parsePrecedentRow(
  row: ReadonlyArray<string>,
  indices: PrecedentColumnIndices,
): PrecedentItem | undefined {
  const themeNumber = normalizeThemeNumber(readCell(row, indices.themeNumber));
  const species = mapSpecies(readCell(row, indices.species));
  const situation = mapSituation(readCell(row, indices.situation));
  const subject = readCell(row, indices.subject);
  const thesis = readCell(row, indices.thesis);
  const sourceDate = normalizeSourceDate(readCell(row, indices.sourceDate));
  const officialUrl = normalizeOfficialUrl(readCell(row, indices.officialUrl));

  if (
    themeNumber.length === 0 ||
    species === undefined ||
    situation === undefined ||
    subject.length === 0 ||
    thesis.length === 0 ||
    sourceDate === undefined ||
    officialUrl === undefined
  ) {
    return undefined;
  }

  return {
    id: `stj-${themeNumber.toLowerCase().replaceAll(/[^a-z0-9]+/gu, "-")}`,
    themeNumber,
    species,
    situation,
    subject,
    thesis,
    sourceDate,
    officialUrl,
  };
}

export function parsePrecedentSnapshotCsv(rawCsv: string): PrecedentSnapshotResult {
  const gridResult = parseCsvGrid(rawCsv);
  if (!gridResult.ok) {
    return gridResult;
  }

  const [headerRow, ...dataRows] = gridResult.rows;
  if (headerRow === undefined || dataRows.length === 0) {
    return {
      ok: false,
      error: "Snapshot CSV inválido: é necessário informar cabeçalho e ao menos um precedente.",
    };
  }

  const columnsResult = resolveColumnIndices(headerRow);
  if (!columnsResult.ok) {
    return columnsResult;
  }

  const seenThemes = new Set<string>();
  const records: Array<PrecedentItem> = [];
  let deduplicatedCount = 0;
  let latestSourceDate = "";

  for (const row of dataRows) {
    const parsed = parsePrecedentRow(row, columnsResult.indices);
    if (parsed !== undefined) {
      if (seenThemes.has(parsed.themeNumber)) {
        deduplicatedCount += 1;
      } else {
        seenThemes.add(parsed.themeNumber);
        records.push(parsed);
        if (parsed.sourceDate > latestSourceDate) {
          latestSourceDate = parsed.sourceDate;
        }
      }
    }
  }

  if (records.length === 0) {
    return {
      ok: false,
      error: "Snapshot CSV inválido: nenhum registro atendeu ao esquema oficial do STJ.",
    };
  }

  return {
    ok: true,
    records,
    sourceDate: latestSourceDate,
    deduplicatedCount,
  };
}
