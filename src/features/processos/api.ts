import {
  createProcessWithSession,
  getProcessByIdWithSession,
  getProcessByCNJWithSession,
} from "@/features/processos/operations";
import { clientRepository } from "@/features/clientes/client-repository";
import type { ProcessFormValues, LegalProcess } from "@/features/processos/types";
import type { SessionContext, DemoOfficeId } from "@/features/acesso/types";

// Função de criação de processo com validação
export function createProcess(
  session: SessionContext | null,
  values: ProcessFormValues,
  clientId: string,
  clientOfficeId: DemoOfficeId,
): { ok: true; processId: string; clientOfficeId: string } | { ok: false; reason: string } {
  if (!session) {
    return { ok: false, reason: "session_missing" };
  }
  if (session.revoked) {
    return { ok: false, reason: "session_revoked" };
  }
  if (session.isGlobalAdmin) {
    return { ok: false, reason: "global_admin_blocked" };
  }

  // Valida cliente está no mesmo escritório
  const clientResult = clientRepository.getById(session, clientId);
  if (!clientResult.ok) {
    return { ok: false, reason: clientResult.reason };
  }

  // Cria processo
  const result = createProcessWithSession(session, values, clientId, clientOfficeId);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }

  return { ok: true, processId: result.processId, clientOfficeId };
}

// Função para buscar processo pelo ID
export function getProcess(
  session: SessionContext | null,
  processId: string,
):
  | { ok: true; process: LegalProcess; clientId: string; officeId: string }
  | { ok: false; reason: string } {
  const result = getProcessByIdWithSession(session, processId);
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

// Função para buscar processo pelo CNJ
export function getProcessByCNJ(
  session: SessionContext | null,
  cnjNumber: string,
): { ok: true; process: LegalProcess; clientId: string } | { ok: false; reason: string } {
  const result = getProcessByCNJWithSession(session, cnjNumber);
  if (!result.ok) {
    return { ok: false, reason: result.reason };
  }
  return result;
}
