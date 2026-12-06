import type { LegalProcess, ProcessFormValues } from "@/features/processos/types";
import type { DemoOfficeId } from "@/features/shared/types";
import type { SessionContext } from "@/features/acesso/types";
import { processRepository } from "@/features/processos/process-repository";
import { clientRepository } from "@/features/clientes/client-repository";

export interface ProcessSession {
  readonly session: SessionContext;
  readonly processId: string;
}

// Cria um processo vinculado a um cliente específico
// VALIDAÇÃO CRÍTICA: verifica que o clientId pertence ao mesmo escritório
export function createProcessWithSession(
  session: SessionContext | null,
  values: ProcessFormValues,
  clientId: string,
  clientOfficeId: DemoOfficeId,
): { ok: true; processId: string } | { ok: false; reason: string } {
  // 1. Valida a sessão
  if (!session) {
    return { ok: false, reason: "session_missing" };
  }
  if (session.revoked) {
    return { ok: false, reason: "session_revoked" };
  }
  if (session.isGlobalAdmin) {
    return { ok: false, reason: "global_admin_blocked" };
  }

  // 2. VALIDAÇÃO CRÍTICA: verifica que o cliente pertence ao MESMO escritório
  // Isso impede vínculo cruzado (cross-office)
  const clientResult = clientRepository.getById(session, clientId);
  if (!clientResult.ok) {
    return { ok: false, reason: clientResult.reason as string };
  }

  // 3. O cliente pertence ao mesmo escritório da sessão - prossegue
  const result = processRepository.create(session, values, clientOfficeId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  return { ok: true, processId: result.data.id };
}

// Busca um processo pelo ID com validação de sessão e escritório
export function getProcessByIdWithSession(
  session: SessionContext | null,
  processId: string,
):
  | { ok: true; process: LegalProcess; clientId: string; officeId: DemoOfficeId }
  | { ok: false; reason: string } {
  const result = processRepository.getById(session, processId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  return {
    ok: true,
    process: result.process,
    clientId: result.clientId,
    officeId: result.officeId,
  };
}

// Busca processo pelo CNJ com validação de escritório
export function getProcessByCNJWithSession(
  session: SessionContext | null,
  cnjNumber: string,
): { ok: true; process: LegalProcess; clientId: string } | { ok: false; reason: string } {
  const result = processRepository.list(session);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  const process = result.data.find((p) => p.cnjNumber === cnjNumber);
  if (!process) {
    return { ok: false, reason: "record_not_found" };
  }

  return { ok: true, process, clientId: process.clientId };
}

// Valida que o processo pertence ao escritório dado
export function assertProcessInOffice(
  session: SessionContext | null,
  processId: string,
  expectedOfficeId: DemoOfficeId,
): { ok: true; clientId: string } | { ok: false; reason: string } {
  const result = getProcessByIdWithSession(session, processId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  if (result.officeId !== expectedOfficeId) {
    return { ok: false, reason: "cross_office_forbidden" };
  }

  return { ok: true, clientId: result.clientId };
}

// Busca processo pelo ID (sem validação extra)
export function getProcessById(
  session: SessionContext | null,
  processId: string,
): LegalProcess | null {
  const result = processRepository.getById(session, processId);
  return result.ok ? result.process : null;
}
