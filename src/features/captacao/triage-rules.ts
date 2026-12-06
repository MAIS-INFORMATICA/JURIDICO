import {
  buildAreaChecklistLabels,
  evaluateDuplicateReasons,
  normalizeTriageText,
} from "@/features/captacao/triage-data";
import {
  TRIAGE_CONFIRMATION_PREFIX,
  suggestNextActionByStage,
  suggestResponsibleByRule,
  urgencyWeight,
} from "@/features/captacao/triage-helpers";
import type {
  DuplicateCandidate,
  DuplicateLookupTarget,
  LeadCaptacao,
  TriagePendingItem,
  TriageSuggestion,
} from "@/features/captacao/types";
import type { AreaJuridica, DemoOfficeId } from "@/features/shared/types";

export function getRecommendedChecklistLabels(
  area: AreaJuridica,
  subject: string,
): ReadonlyArray<string> {
  return buildAreaChecklistLabels(area, normalizeTriageText(subject));
}

export function getMissingChecklistLabels(lead: LeadCaptacao): ReadonlyArray<string> {
  const recommended = getRecommendedChecklistLabels(lead.area, lead.subject);
  const existing = new Set(lead.checklist.map((entry) => normalizeTriageText(entry.label)));
  return recommended.filter((label) => !existing.has(normalizeTriageText(label)));
}

export function buildTriageSuggestion(lead: LeadCaptacao): TriageSuggestion {
  const assignment = suggestResponsibleByRule(
    lead.officeId,
    lead.area,
    normalizeTriageText(lead.subject),
  );
  const nextAction = suggestNextActionByStage(lead.stage, lead.area);
  const followUp =
    lead.urgency === "Alta"
      ? "Em 24h · Confirmação de triagem prioritária"
      : "Em 48h · Retorno de triagem assistida";

  return {
    suggestedResponsible: assignment.responsible,
    suggestedNextAction: nextAction,
    suggestedNextFollowUp: followUp,
    justification: `${TRIAGE_CONFIRMATION_PREFIX} (${lead.area} · ${assignment.reason}; urgência mantida em "${lead.urgency}" até revisão humana).`,
    missingChecklist: getMissingChecklistLabels(lead),
  };
}

export function findDuplicateCandidates(
  target: DuplicateLookupTarget,
  leads: ReadonlyArray<LeadCaptacao>,
): ReadonlyArray<DuplicateCandidate> {
  const sameOfficeLeads = leads.filter(
    (candidate) => candidate.officeId === target.officeId && candidate.id !== target.id,
  );
  const candidates: Array<DuplicateCandidate> = [];
  for (const candidate of sameOfficeLeads) {
    const reasons = evaluateDuplicateReasons(target, candidate);
    if (reasons.length > 0) {
      candidates.push({
        leadId: candidate.id,
        leadName: candidate.name,
        stage: candidate.stage,
        subject: candidate.subject,
        responsible: candidate.responsible,
        reasons,
      });
    }
  }
  return candidates;
}

export function buildOfficeTriageQueue(
  leads: ReadonlyArray<LeadCaptacao>,
  officeId: DemoOfficeId,
): ReadonlyArray<TriagePendingItem> {
  const officeLeads = leads.filter(
    (lead) => lead.officeId === officeId && lead.stage !== "Convertido",
  );
  const items: Array<TriagePendingItem> = officeLeads.map((lead) => {
    const pendingChecklistCount = lead.checklist.filter((entry) => !entry.done).length;
    const missingRecommendedCount = getMissingChecklistLabels(lead).length;
    const duplicateCount = findDuplicateCandidates(lead, officeLeads).length;
    const parts: Array<string> = [];
    if (pendingChecklistCount > 0) {
      parts.push(`${pendingChecklistCount} checklist pendente`);
    }
    if (missingRecommendedCount > 0) {
      parts.push(`${missingRecommendedCount} padrão faltante`);
    }
    if (duplicateCount > 0) {
      parts.push(`${duplicateCount} possível duplicata`);
    }
    if (parts.length === 0) {
      parts.push(`Etapa ${lead.stage} aguardando avanço`);
    }
    return {
      leadId: lead.id,
      leadName: lead.name,
      stage: lead.stage,
      urgency: lead.urgency,
      responsible: lead.responsible,
      pendingChecklistCount,
      missingRecommendedCount,
      duplicateCount,
      summaryLabel: parts.join(" · "),
    };
  });

  return items.toSorted((left, right) => {
    const duplicateDiff = right.duplicateCount - left.duplicateCount;
    return duplicateDiff === 0
      ? urgencyWeight(right.urgency) - urgencyWeight(left.urgency)
      : duplicateDiff;
  });
}
