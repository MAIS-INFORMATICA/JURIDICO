import { createProcessWithSession, getProcessByIdWithSession, getProcessByCNJWithSession, assertProcessInOffice } from "@/features/processos/operations";
import { clientRepository } from "@/features/clientes/client-repository";
import type { ProcessFormValues, LegalProcess } from "@/features/processos/types";

// Função de criação de processo com validação
export async function createProcess(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
  values: ProcessFormValues,
  clientId: string,
  clientOfficeId: string,
): Promise<{ ok: true; processId: string; clientOfficeId: string } | { ok: false; reason: string }> {
  if (!session) return { ok: false, reason: "session_missing" };
  if (session.revoked) return { ok: false, reason: "session_revoked" };
  if (session.isGlobalAdmin) return { ok: false, reason: "global_admin_blocked" };
  
  // Valida cliente está no mesmo escritório
  const clientResult = clientRepository.search(session as any, "");
  if (!clientResult.ok) return { ok: false, reason: clientResult.reason };
  
  // Cria processo
  const result = createProcessWithSession(session as any, values, clientId, clientOfficeId as any);
  if (!result.ok) return { ok: false, reason: result.reason };
  
  return { ok: true, processId: result.processId, clientOfficeId };
}

// Função para buscar processo pelo ID
export function getProcess(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
  processId: string,
): { ok: true; process: LegalProcess; clientId: string; officeId: string } | { ok: false; reason: string } {
  const result = getProcessByIdWithSession(session as any, processId);
  if (!result.ok) return { ok: false, reason: result.reason };
  return { ok: true, process: result.process, clientId: result.clientId, officeId: result.officeId };
}

// Função para buscar processo pelo CNJ
export function getProcessByCNJ(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
  cnjNumber: string,
): { ok: true; process: LegalProcess; clientId: string } | { ok: false; reason: string } {
  const result = getProcessByCNJWithSession(session as any, cnjNumber);
  if (!result.ok) return { ok: false, reason: result.reason };
  return result;
}