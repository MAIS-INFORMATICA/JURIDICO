import { SILVA_CAPTACAO_PRIMARY } from "@/features/captacao/fixtures-silva";
import { SILVA_CAPTACAO_EXTRA } from "@/features/captacao/fixtures-silva-extra";
import { TOCANTINS_CAPTACAO_LEADS } from "@/features/captacao/fixtures-tocantins";
import { TOCANTINS_CAPTACAO_EXTRA } from "@/features/captacao/fixtures-tocantins-extra";
import type { LeadCaptacao } from "@/features/captacao/types";

export const INITIAL_CAPTACAO_LEADS: ReadonlyArray<LeadCaptacao> = [
  ...SILVA_CAPTACAO_PRIMARY,
  ...SILVA_CAPTACAO_EXTRA,
  ...TOCANTINS_CAPTACAO_LEADS,
  ...TOCANTINS_CAPTACAO_EXTRA,
];
