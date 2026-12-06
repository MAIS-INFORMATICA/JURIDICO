import { createClientWithSession, getClientByIdWithSession } from "@/features/clientes/operations";
import { clientRepository } from "@/features/clientes/client-repository";

// Função de criação de cliente
export async function createClient(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
  values: any,
): Promise<{ ok: true; clientId: string; client: any } | { ok: false; reason: string }> {
  if (!session) return { ok: false, reason: "session_missing" };
  if (session.revoked) return { ok: false, reason: "session_revoked" };
  if (session.isGlobalAdmin) return { ok: false, reason: "global_admin_blocked" };
  
  const result = createClientWithSession(session as any, values);
  if (!result.ok) return { ok: false, reason: result.reason };
  
  const clientResult = clientRepository.search(session as any, "");
  if (!clientResult.ok) return { ok: false, reason: clientResult.reason };
  
  return { ok: true, clientId: result.clientId, client: clientResult.data[0] };
}

// Função para buscar cliente pelo ID
export function getClient(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
  clientId: string,
): { ok: true; client: any; officeId: string } | { ok: false; reason: string } {
  if (!session) return { ok: false, reason: "session_missing" };
  const result = getClientByIdWithSession(session as any, clientId);
  if (!result.ok) return { ok: false, reason: result.reason };
  
  const clientResult = clientRepository.search(session as any, "");
  if (!clientResult.ok) return { ok: false, reason: clientResult.reason };
  
  return { ok: true, client: clientResult.data[0], officeId: session.officeId };
}

// Função para listar clientes
export function listClients(
  session: { officeId: string; userId: string; role: string; revoked: boolean; isGlobalAdmin: boolean } | null,
): { ok: true; clients: any[]; officeId: string } | { ok: false; reason: string } {
  if (!session) return { ok: false, reason: "session_missing" };
  
  const result = clientRepository.search(session as any, "");
  if (!result.ok) return { ok: false, reason: result.reason };
  
  return { ok: true, clients: result.data, officeId: session.officeId };
}