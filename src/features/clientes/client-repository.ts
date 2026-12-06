import { createInMemoryScopedRepository } from "@/features/acesso/scoped-repository";
import type { ScopedRecord, SessionContext } from "@/features/acesso/types";
import type { ClientFormValues, ClientProfile } from "@/features/clientes/types";
import type { DemoOfficeId } from "@/features/shared/types";

// Client como ScopedRecord
interface ClientRecord extends ScopedRecord {
  name: string;
  personType: "Pessoa Física" | "Pessoa Jurídica";
  maskedDocument: string;
  rgOrIe: string;
  birthOrFoundationDate: string;
  maritalStatus: string;
  professionOrSegment: string;
  email: string;
  phone: string;
  whatsapp: string;
  city: string;
  address: string;
  originChannel: string;
  area: "Direito bancário" | "Direito previdenciário";
  status: "Ativo" | "Em triagem" | "Inativo";
  powerOfAttorneyStatus: "Assinada" | "Pendente" | "Em revisão";
  responsible: string;
  linkedProcesses: ReadonlyArray<string>;
  documentsChecklist: ReadonlyArray<{ id: string; label: string; checked: boolean }>;
  notes: string;
}

// Factory para criar client record a partir do form
function createClientRecord(
  values: ClientFormValues,
  officeId: DemoOfficeId,
  clientId: string,
): ClientRecord {
  return {
    id: `cli-${clientId}`,
    officeId,
    label: values.name,
    name: values.name,
    personType: values.personType,
    maskedDocument: values.maskedDocument,
    rgOrIe: values.rgOrIe,
    birthOrFoundationDate: values.birthOrFoundationDate,
    maritalStatus: values.maritalStatus,
    professionOrSegment: values.professionOrSegment,
    email: values.email,
    phone: values.phone,
    whatsapp: values.whatsapp,
    city: values.city,
    address: values.address,
    originChannel: values.originChannel,
    area: values.area,
    status: values.status,
    powerOfAttorneyStatus: values.powerOfAttorneyStatus,
    responsible: values.responsible,
    linkedProcesses: [],
    documentsChecklist: [],
    notes: values.notes,
  };
}

// Converter record para perfil UI
function toClientProfile(record: ClientRecord): ClientProfile {
  return {
    id: record.id,
    officeId: record.officeId,
    name: record.name,
    personType: record.personType,
    maskedDocument: record.maskedDocument,
    rgOrIe: record.rgOrIe,
    birthOrFoundationDate: record.birthOrFoundationDate,
    maritalStatus: record.maritalStatus,
    professionOrSegment: record.professionOrSegment,
    email: record.email,
    phone: record.phone,
    whatsapp: record.whatsapp,
    city: record.city,
    address: record.address,
    originChannel: record.originChannel,
    area: record.area,
    status: record.status,
    powerOfAttorneyStatus: record.powerOfAttorneyStatus,
    responsible: record.responsible,
    linkedProcesses: record.linkedProcesses,
    documentsChecklist: record.documentsChecklist,
    notes: record.notes,
  };
}

// Repositório scoped para clientes
const clientRepo = createInMemoryScopedRepository<ClientRecord>([]);

// Counter para IDs sequenciais por escritório
const clientCounters: Record<DemoOfficeId, number> = {
  "silva-associados": 2,
  "nucleo-tocantins": 1,
};

export interface ClientRepository {
  getById(
    session: SessionContext | null,
    clientId: string,
  ): { ok: true; data: ClientProfile } | { ok: false; reason: string };
  create(
    session: SessionContext,
    values: ClientFormValues,
  ): { ok: true; data: ClientProfile } | { ok: false; reason: string };
  search(
    session: SessionContext | null,
    query: string,
  ): { ok: true; data: ReadonlyArray<ClientRecord> } | { ok: false; reason: string };
  exportRows(
    session: SessionContext | null,
  ): { ok: true; data: ReadonlyArray<ClientRecord> } | { ok: false; reason: string };
}

export const clientRepository: ClientRepository = {
  getById(session, clientId) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = clientRepo.getById(session, clientId);
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: toClientProfile(result.data) };
  },

  create(session, values) {
    clientCounters[session.officeId] = (clientCounters[session.officeId] ?? 0) + 1;
    const record = createClientRecord(
      values,
      session.officeId,
      String(clientCounters[session.officeId]),
    );
    const result = clientRepo.create(session, { record });
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: toClientProfile(result.data) };
  },

  search(session, query) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = clientRepo.search(session, query);
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: result.data };
  },

  exportRows(session) {
    if (!session) {
      return { ok: false, reason: "session_missing" };
    }
    const result = clientRepo.exportRows(session);
    if (!result.ok) {
      return { ok: false, reason: result.decision.reason ?? "unknown" };
    }
    return { ok: true, data: result.data };
  },
};
