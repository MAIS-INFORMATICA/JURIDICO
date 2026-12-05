import type { ChecklistEntry, LeadCaptacao, LeadNoteEntry } from "@/features/captacao/types";

let quickActionCounter = 0;

function nextQuickStamp(): string {
  quickActionCounter += 1;
  return `${Date.now()}-${quickActionCounter}`;
}

export function convertLeadToClientInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
): Array<LeadCaptacao> {
  const stamp = nextQuickStamp();
  return leads.map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    const conversionNote: LeadNoteEntry = {
      id: `note-convert-${stamp}`,
      dateLabel: "Agora (em memória)",
      author: lead.responsible,
      text: "Lead convertido em cliente (simulação em memória).",
    };
    return {
      ...lead,
      stage: "Convertido",
      notesHistory: [conversionNote, ...lead.notesHistory],
    };
  });
}

export function buildDuplicatedLeadInMemory(source: LeadCaptacao): LeadCaptacao {
  const stamp = nextQuickStamp();
  const copyChecklist: Array<ChecklistEntry> = source.checklist.map((entry, index) => ({
    ...entry,
    id: `chk-copy-${stamp}-${index}`,
  }));
  const copyNote: LeadNoteEntry = {
    id: `note-copy-${stamp}`,
    dateLabel: "Agora (em memória)",
    author: source.responsible,
    text: `Cópia criada em memória a partir de "${source.name}".`,
  };
  return {
    ...source,
    id: `lead-copy-${stamp}`,
    name: `(Cópia) ${source.name}`,
    createdAtLabel: "Agora (em memória)",
    checklist: copyChecklist,
    notesHistory: [copyNote, ...source.notesHistory],
  };
}

export function archiveLeadInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
): Array<LeadCaptacao> {
  return leads.filter((lead) => lead.id !== leadId);
}
