import { createInMemoryScopedRepository } from "@/features/acesso/scoped-repository";
import type { ScopedRecord, SessionContext } from "@/features/acesso/types";
import type { LegalProcess, ProcessFormValues } from "@/features/processos/types";
import type { DemoOfficeId } from "@/features/shared/types";

// Process record como ScopedRecord
interface ProcessRecord extends ScopedRecord {
  cnjNumber: string;
  clientId: string;
  clientName: string;
  opposingParty: string;
  area: "Direito bancário" | "Direito previdenciário";
  subject: string;
  proceduralClass: string;
  court: string;
  courtSystem: "PJe" | "e-SAJ" | "eproc" | "Projudi";
  instance: "1º Grau" | "2º Grau" | "Superior";
  caseValueBrl: number;
  distributionDate: string;
  priority: "Normal" | "Idoso (60+)" | "Doença grave" | "Urgente / Liminar";
  secretJustice: boolean;
  lastMovement: string;
  phase: "Inicial" | "Instrução" | "Perícia" | "Recursal" | "Execução";
  status: "Em andamento" | "Concluso" | "Suspenso" | "Sentenciado" | "Finalizado";
  responsible: string;
  updatedAt: string;
  deadlines: ReadonlyArray<{
    id: string;
    type: string;
    dateLabel: string;
    time: string;
    description: string;
    fatal: boolean;
    completed?: boolean | undefined;
  }>;
  syntheticDocumentTitle: string;
  syntheticDocumentPreview: string;
}

// Factory para criar process record
function createProcessRecord(
  values: ProcessFormValues,
  officeId: DemoOfficeId,
  processId: string,
): ProcessRecord {
  const generatedId = `proc-${processId}`;
  return {
    id: generatedId,
    officeId,
    label: values.cnjNumber,
    cnjNumber: values.cnjNumber,
    clientId: values.clientId,
    clientName: values.clientName,
    opposingParty: values.opposingParty,
    area: values.area,
    subject: values.subject,
    proceduralClass: values.proceduralClass,
    court: values.court,
    courtSystem: values.courtSystem,
    instance: values.instance,
    caseValueBrl: values.caseValueBrl,
    distributionDate: values.distributionDate,
    priority: values.priority,
    secretJustice: values.secretJustice,
    lastMovement: values.lastMovement,
    phase: values.phase,
    status: values.status,
    responsible: values.responsible,
    updatedAt: new Date().toISOString(),
    deadlines: [],
    syntheticDocumentTitle: `Processo ${values.cnjNumber} ${values.subject}`,
    syntheticDocumentPreview: `Processo fictício ${values.cnjNumber} Cliente: ${values.clientName}\n[Prévia textual sintética sem valor jurídico.]`,
  };
}

// Converter para LegalProcess (UI type)
function toLegalProcess(record: ProcessRecord): LegalProcess {
  return {
    id: record.id,
    officeId: record.officeId,
    cnjNumber: record.cnjNumber,
    clientId: record.clientId,
    clientName: record.clientName,
    opposingParty: record.opposingParty,
    area: record.area,
    subject: record.subject,
    proceduralClass: record.proceduralClass,
    court: record.court,
    courtSystem: record.courtSystem,
    instance: record.instance,
    caseValueBrl: record.caseValueBrl,
    distributionDate: record.distributionDate,
    priority: record.priority,
    secretJustice: record.secretJustice,
    lastMovement: record.lastMovement,
    phase: record.phase,
    status: record.status,
    responsible: record.responsible,
    updatedAt: record.updatedAt,
    deadlines: record.deadlines,
    syntheticDocumentTitle: record.syntheticDocumentTitle,
    syntheticDocumentPreview: record.syntheticDocumentPreview,
  };
}

// Repositório scoped para processos
const processRepo = createInMemoryScopedRepository<Array<ProcessRecord>>([]);

// Counter para IDs sequenciais por escritório
const processCounters: Record<DemoOfficeId, number> = {
  "silva-associados": 2,
  "nucleo-tocantins": 2,
};

export interface ProcessRepository {
  // Busca processo pelo ID, retornando também dados do cliente vinculado
  getById(
    session: SessionContext | null,
    processId: string,
  ):
    | { ok: true; process: LegalProcess; clientId: string; officeId: DemoOfficeId }
    | { ok: false; reason: string };

  // Lista processos do escritório da sessão
  list(
    session: SessionContext | null,
  ): { ok: true; data: ReadonlyArray<LegalProcess> } | { ok: false; reason: string };

  // Cria processo vinculado a um cliente específico
  // VALIDAÇÃO CRÍTICA: verifica que o clientId pertence ao mesmo escritório
  create(
    session: SessionContext,
    values: ProcessFormValues,
    clientOfficeId: DemoOfficeId,
  ): { ok: true; data: LegalProcess } | { ok: false; reason: string };

  // Atualiza processo existente
  update(
    session: SessionContext | null,
    processId: string,
    values: Partial<ProcessFormValues>,
  ): { ok: true; data: LegalProcess } | { ok: false; reason: string };

  // Busca processo pelo CNJ (para navegação direta)
  findByCNJ(
    session: SessionContext | null,
    cnjNumber: string,
  ): { ok: true; data: LegalProcess } | { ok: false; reason: string };
}

export const processRepository: ProcessRepository = {
  getById(session, processId) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = processRepo.getById(session, processId);
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }

    const process = toLegalProcess(result.data);
    return { ok: true, process, clientId: process.clientId, officeId: session.officeId };
  },

  list(session) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = processRepo.search(session, "");
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: result.data.map(toLegalProcess) };
  },

  create(session, values, clientOfficeId) {
    // VALIDAÇÃO CRÍTICA: cliente deve pertencer ao MESMO escritório da sessão
    if (session.officeId !== clientOfficeId) {
      return { ok: false, reason: "cross_office_forbidden" };
    }

    processCounters[session.officeId] = (processCounters[session.officeId] ?? 0) + 1;
    const record = createProcessRecord(
      values,
      session.officeId,
      String(processCounters[session.officeId]),
    );
    const result = processRepo.create(session, { record });
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: toLegalProcess(result.data) };
  },

  update(session, processId, values) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = processRepo.update(session, processId, { label: values.cnjNumber ?? "" });
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: toLegalProcess(result.data) };
  },

  findByCNJ(session, cnjNumber) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = processRepo.search(session, cnjNumber);
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    if (!result.data[0]) {
      return { ok: false, reason: "record_not_found" };
    }
    return { ok: true, data: toLegalProcess(result.data[0]) };
  },
};
