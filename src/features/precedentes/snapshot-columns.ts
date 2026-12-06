import { normalizeLookupText } from "@/features/precedentes/snapshot-normalizers";

export interface PrecedentColumnIndices {
  readonly themeNumber: number;
  readonly species: number;
  readonly situation: number;
  readonly subject: number;
  readonly thesis: number;
  readonly sourceDate: number;
  readonly officialUrl: number;
}

const COLUMN_ALIASES: ReadonlyArray<{
  readonly key: keyof PrecedentColumnIndices;
  readonly label: string;
  readonly aliases: ReadonlyArray<string>;
}> = [
  { key: "themeNumber", label: "Tema/Número", aliases: ["tema/numero", "tema", "numero", "numero do tema"] },
  { key: "species", label: "Espécie/Recurso", aliases: ["especie/recurso", "especie", "recurso", "tipo"] },
  { key: "situation", label: "Situação", aliases: ["situacao", "status"] },
  { key: "subject", label: "Assunto", aliases: ["assunto", "materia"] },
  {
    key: "thesis",
    label: "Tese/Questão submetida",
    aliases: ["tese/questao submetida", "tese", "questao submetida", "enunciado"],
  },
  { key: "sourceDate", label: "Data da fonte", aliases: ["data da fonte", "data_fonte", "data", "atualizacao"] },
  { key: "officialUrl", label: "Link oficial STJ", aliases: ["link oficial stj", "link", "url", "url oficial"] },
];

export function resolveColumnIndices(
  headerRow: ReadonlyArray<string>,
): { readonly ok: true; readonly indices: PrecedentColumnIndices } | { readonly ok: false; readonly error: string } {
  const normalizedHeaders = headerRow.map((header) => normalizeLookupText(header));
  const missing: Array<string> = [];
  const found: Partial<Record<keyof PrecedentColumnIndices, number>> = {};

  for (const column of COLUMN_ALIASES) {
    const matchIndex = normalizedHeaders.findIndex((header) => column.aliases.includes(header));
    if (matchIndex === -1) {
      missing.push(column.label);
    } else {
      found[column.key] = matchIndex;
    }
  }

  if (
    missing.length > 0 ||
    found.themeNumber === undefined ||
    found.species === undefined ||
    found.situation === undefined ||
    found.subject === undefined ||
    found.thesis === undefined ||
    found.sourceDate === undefined ||
    found.officialUrl === undefined
  ) {
    return {
      ok: false,
      error: `Cabeçalho CSV inválido. Colunas obrigatórias ausentes: ${missing.join(", ")}.`,
    };
  }

  return {
    ok: true,
    indices: {
      themeNumber: found.themeNumber,
      species: found.species,
      situation: found.situation,
      subject: found.subject,
      thesis: found.thesis,
      sourceDate: found.sourceDate,
      officialUrl: found.officialUrl,
    },
  };
}
