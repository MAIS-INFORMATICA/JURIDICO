import type {
  CaptacaoEtapa,
  LeadCaptacao,
  LeadFormValues,
  LeadNoteEntry,
} from "@/features/captacao/types";
import { getNextCaptacaoStage } from "@/features/captacao/utils";
import type { DemoOfficeId } from "@/features/shared/types";

export function advanceLeadInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
): Array<LeadCaptacao> {
  return leads.map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    const nextStage = getNextCaptacaoStage(lead.stage);
    return nextStage === null ? lead : { ...lead, stage: nextStage };
  });
}

export function setLeadStageInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  stage: CaptacaoEtapa,
): Array<LeadCaptacao> {
  return leads.map((lead) => (lead.id === leadId ? { ...lead, stage } : lead));
}

export function toggleLeadChecklistInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  itemId: string,
): Array<LeadCaptacao> {
  return leads.map((lead) => {
    if (lead.id !== leadId) {
      return lead;
    }
    return {
      ...lead,
      checklist: lead.checklist.map((entry) =>
        entry.id === itemId ? { ...entry, done: !entry.done } : entry,
      ),
    };
  });
}

export function addLeadChecklistItemInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  label: string,
): Array<LeadCaptacao> {
  const trimmed = label.trim();
  if (trimmed.length === 0) {
    return [...leads];
  }
  const newItem = {
    id: `chk-mem-${Date.now()}`,
    label: trimmed,
    done: false,
  };
  return leads.map((lead) =>
    lead.id === leadId ? { ...lead, checklist: [...lead.checklist, newItem] } : lead,
  );
}

export function addLeadNoteInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  text: string,
  author: string,
): Array<LeadCaptacao> {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    return [...leads];
  }
  const newNote: LeadNoteEntry = {
    id: `note-mem-${Date.now()}`,
    dateLabel: "Agora (em memória)",
    author: author.trim().length > 0 ? author.trim() : "Equipe de triagem",
    text: trimmed,
  };
  return leads.map((lead) =>
    lead.id === leadId ? { ...lead, notesHistory: [newNote, ...lead.notesHistory] } : lead,
  );
}

export function createLeadInMemory(
  officeId: DemoOfficeId,
  input: LeadFormValues,
): LeadCaptacao {
  const stamp = Date.now();
  return {
    id: `lead-mem-${stamp}`,
    officeId,
    name: input.name,
    phone: input.phone,
    email: input.email,
    whatsapp: input.whatsapp,
    maskedDocument: input.maskedDocument,
    city: input.city,
    subject: input.subject,
    summary: input.summary,
    area: input.area,
    channel: input.channel,
    stage: "Novo contato",
    urgency: input.urgency,
    referredBy: input.referredBy,
    estimatedValue: input.estimatedValue,
    createdAtLabel: "Agora (em memória)",
    nextFollowUpLabel: input.nextFollowUpLabel,
    responsible: input.responsible,
    feeModel: input.feeModel,
    feeProposalNote: input.feeProposalNote,
    checklist: [
      { id: `chk-${stamp}-1`, label: "Validar dados iniciais fictícios", done: false },
      { id: `chk-${stamp}-2`, label: "Solicitar documentos comprobatórios", done: false },
    ],
    notesHistory: [
      {
        id: `note-${stamp}-1`,
        dateLabel: "Agora (em memória)",
        author: input.responsible,
        text: "Captação registrada em memória para triagem inicial.",
      },
    ],
    triageHistory: [],
  };
}

export function updateLeadInMemory(
  leads: ReadonlyArray<LeadCaptacao>,
  leadId: string,
  input: LeadFormValues,
): Array<LeadCaptacao> {
  return leads.map((lead) =>
    lead.id === leadId ? { ...lead, ...input } : lead,
  );
}
