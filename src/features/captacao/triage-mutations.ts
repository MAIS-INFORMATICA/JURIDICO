import { normalizeTriageText } from "@/features/captacao/triage-data";
import type {
  ChecklistEntry,
  LeadCaptacao,
  LeadNoteEntry,
  TriageAuditEntry,
  TriageSuggestion,
} from "@/features/captacao/types";

let triageStampCounter = 0;

function nextTriageStamp(): string {
  triageStampCounter += 1;
  return `${Date.now()}-${triageStampCounter}`;
}

export function applyTriageSuggestionInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  suggestion: TriageSuggestion,
  actorName: string,
): Array<LeadCaptacao> {
  const stamp = nextTriageStamp();
  const actor = actorName.trim().length > 0 ? actorName.trim() : "Advogado responsável";

  return leads.map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    const triageEntry: TriageAuditEntry = {
      id: `triage-sug-${stamp}`,
      dateLabel: "Agora (em memória)",
      actor,
      action: `Sugestão confirmada: ${suggestion.suggestedResponsible} · ${suggestion.suggestedNextAction}`,
      justification: suggestion.justification,
    };
    const noteEntry: LeadNoteEntry = {
      id: `note-triage-${stamp}`,
      dateLabel: "Agora (em memória)",
      author: actor,
      text: `Triagem confirmada manualmente: ${suggestion.suggestedResponsible} — ${suggestion.suggestedNextAction}.`,
    };
    return {
      ...lead,
      responsible: suggestion.suggestedResponsible,
      nextFollowUpLabel: suggestion.suggestedNextFollowUp,
      triageHistory: [triageEntry, ...(lead.triageHistory ?? [])],
      notesHistory: [noteEntry, ...lead.notesHistory],
    };
  });
}

export function applyMissingChecklistInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  labels: ReadonlyArray<string>,
  actorName: string,
): Array<LeadCaptacao> {
  const stamp = nextTriageStamp();
  const actor = actorName.trim().length > 0 ? actorName.trim() : "Advogado responsável";

  return leads.map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    const existing = new Set(lead.checklist.map((entry) => normalizeTriageText(entry.label)));
    const newEntries: Array<ChecklistEntry> = [];
    for (const label of labels) {
      const trimmed = label.trim();
      if (trimmed.length > 0 && !existing.has(normalizeTriageText(trimmed))) {
        newEntries.push({
          id: `chk-rule-${stamp}-${newEntries.length}`,
          label: trimmed,
          done: false,
        });
      }
    }
    if (newEntries.length === 0) {
      return lead;
    }
    const triageEntry: TriageAuditEntry = {
      id: `triage-chk-${stamp}`,
      dateLabel: "Agora (em memória)",
      actor,
      action: `Checklist padrão aplicado (+${newEntries.length} itens)`,
      justification: `Sugestão automática por regra — requer confirmação humana (${lead.area}).`,
    };
    return {
      ...lead,
      checklist: [...lead.checklist, ...newEntries],
      triageHistory: [triageEntry, ...(lead.triageHistory ?? [])],
    };
  });
}
