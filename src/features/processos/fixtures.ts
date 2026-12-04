import { SILVA_BANKING_PROCESSES } from "@/features/processos/fixtures-silva-bancario";
import { SILVA_CLOSED_PROCESSES } from "@/features/processos/fixtures-silva-encerrados";
import { SILVA_PREV_PROCESSES } from "@/features/processos/fixtures-silva-prev";
import { TOCANTINS_PROCESSES } from "@/features/processos/fixtures-tocantins";
import type { LegalProcess } from "@/features/processos/types";
import type { DemoOfficeId } from "@/features/shared/types";

export const INITIAL_PROCESSES: ReadonlyArray<LegalProcess> = [
  ...SILVA_BANKING_PROCESSES,
  ...SILVA_PREV_PROCESSES,
  ...SILVA_CLOSED_PROCESSES,
  ...TOCANTINS_PROCESSES,
];

export function filterProcessesByOffice(
  processes: ReadonlyArray<LegalProcess>,
  officeId: DemoOfficeId,
): Array<LegalProcess> {
  return processes.filter((item) => item.officeId === officeId);
}

export function findProcessByKey(
  processes: ReadonlyArray<LegalProcess>,
  key: string,
): LegalProcess | undefined {
  return processes.find((item) => item.id === key || item.cnjNumber === key);
}
