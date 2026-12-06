import type {
  ChecklistEntry,
  LeadCaptacao,
  LeadNoteEntry,
  TriageAuditEntry,
} from "@/features/captacao/types";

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
    if (lead.convertedClientId !== undefined || lead.stage === "Convertido") {
      return lead;
    }
    const convertedClientId = `cli-sim-${lead.officeId}-${lead.id}`;
    const conversionNote: LeadNoteEntry = {
      id: `note-convert-${stamp}`,
      dateLabel: "Agora (em memória)",
      author: lead.responsible,
      text: "Lead convertido em cliente (simulação em memória).",
    };
    const conversionTriageEntry: TriageAuditEntry = {
      id: `triage-convert-${stamp}`,
      dateLabel: "Agora (em memória)",
      actor: lead.responsible,
      action: `Conversão idempotente concluída (${convertedClientId})`,
      justification: "Conversão confirmada manualmente com bloqueio de duplicidade por ID único.",
    };
    return {
      ...lead,
      stage: "Convertido",
      convertedClientId,
      notesHistory: [conversionNote, ...lead.notesHistory],
      triageHistory: [conversionTriageEntry, ...(lead.triageHistory ?? [])],
    };
  });
}

export function buildDuplicatedLeadInMemory(source: LeadCaptacao): LeadCaptacao {
  const stamp = nextQuickStamp();
  const { convertedClientId: _convertedClientId, ...baseSource } = source;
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
    ...baseSource,
    id: `lead-copy-${stamp}`,
    name: `(Cópia) ${source.name}`,
    createdAtLabel: "Agora (em memória)",
    checklist: copyChecklist,
    notesHistory: [copyNote, ...source.notesHistory],
    triageHistory: [],
  };
}

export function archiveLeadInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
): Array<LeadCaptacao> {
  return leads.filter((lead) => lead.id !== leadId);
}
