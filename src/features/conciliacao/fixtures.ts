import { SILVA_AGREEMENTS_PRIMARY } from "@/features/conciliacao/fixtures-silva";
import { SILVA_AGREEMENTS_EXTRA } from "@/features/conciliacao/fixtures-silva-extra";
import { TOCANTINS_AGREEMENTS } from "@/features/conciliacao/fixtures-tocantins";
import type { AgreementRecord } from "@/features/conciliacao/types";

export const INITIAL_AGREEMENTS: ReadonlyArray<AgreementRecord> = [
  ...SILVA_AGREEMENTS_PRIMARY,
  ...SILVA_AGREEMENTS_EXTRA,
  ...TOCANTINS_AGREEMENTS,
];
