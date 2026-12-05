import type {
  AccessDecision,
  AccessDenialReason,
  ActionKind,
  SessionContext,
} from "@/features/acesso/types";
import type { DemoOfficeId, DemoRole } from "@/features/shared/types";

const ROLE_ACTIONS: Record<DemoRole, ReadonlyArray<ActionKind>> = {
  Estagiário: ["read", "search"],
  Advogado: ["read", "search", "create", "update", "file:read", "file:upload"],
  Administrador: ["read", "search", "create", "update", "export", "file:read", "file:upload"],
};

function deny(
  action: ActionKind,
  reason: AccessDenialReason,
  sessionOfficeId: DemoOfficeId | null,
  resourceOfficeId: DemoOfficeId | null,
): AccessDecision {
  return {
    allowed: false,
    reason,
    action,
    sessionOfficeId,
    resourceOfficeId,
  };
}

function allow(
  action: ActionKind,
  sessionOfficeId: DemoOfficeId,
  resourceOfficeId: DemoOfficeId,
): AccessDecision {
  return {
    allowed: true,
    reason: null,
    action,
    sessionOfficeId,
    resourceOfficeId,
  };
}

function validateSessionIdentity(
  session: SessionContext | null,
  action: ActionKind,
  resourceOfficeId: DemoOfficeId | null,
): AccessDecision | null {
  if (session === null) {
    return deny(action, "session_missing", null, resourceOfficeId);
  }
  if (session.revoked) {
    return deny(action, "session_revoked", session.officeId, resourceOfficeId);
  }
  if (session.isGlobalAdmin) {
    return deny(action, "global_admin_blocked", session.officeId, resourceOfficeId);
  }
  return null;
}

function isRolePermitted(role: DemoRole, action: ActionKind): boolean {
  return ROLE_ACTIONS[role].includes(action);
}

/**
 * Avalia se uma sessão pode executar uma ação em nível de coleção no próprio escritório.
 * @param session Sessão autenticada ou nula.
 * @param action Ação solicitada na coleção.
 * @returns Decisão estruturada de autorização.
 */
export function authorizeCollectionAction(
  session: SessionContext | null,
  action: ActionKind,
): AccessDecision {
  const targetOffice = session === null ? null : session.officeId;
  const sessionBlock = validateSessionIdentity(session, action, targetOffice);
  if (sessionBlock !== null) {
    return sessionBlock;
  }
  if (session === null) {
    return deny(action, "session_missing", null, null);
  }
  if (!isRolePermitted(session.role, action)) {
    return deny(action, "role_not_permitted", session.officeId, session.officeId);
  }
  return allow(action, session.officeId, session.officeId);
}

/**
 * Avalia se uma sessão pode executar uma ação sobre um recurso pertencente a um escritório.
 * @param session Sessão autenticada ou nula.
 * @param action Ação solicitada sobre o recurso.
 * @param resourceOfficeId Identificador do escritório dono do recurso.
 * @returns Decisão estruturada de autorização.
 */
export function authorizeResourceAccess(
  session: SessionContext | null,
  action: ActionKind,
  resourceOfficeId: DemoOfficeId,
): AccessDecision {
  const sessionBlock = validateSessionIdentity(session, action, resourceOfficeId);
  if (sessionBlock !== null) {
    return sessionBlock;
  }
  if (session === null) {
    return deny(action, "session_missing", null, resourceOfficeId);
  }
  if (session.officeId !== resourceOfficeId) {
    return deny(action, "cross_office_forbidden", session.officeId, resourceOfficeId);
  }
  if (!isRolePermitted(session.role, action)) {
    return deny(action, "role_not_permitted", session.officeId, resourceOfficeId);
  }
  return allow(action, session.officeId, resourceOfficeId);
}

/**
 * Garante no lado do servidor que a sessão pertence ao escritório do recurso alvo.
 * @param session Sessão autenticada ou nula.
 * @param resourceOfficeId Identificador do escritório dono do recurso.
 * @returns Contexto de sessão validado para o escritório alvo.
 */
export function assertOfficeScope(
  session: SessionContext | null,
  resourceOfficeId: DemoOfficeId,
): SessionContext {
  const decision = authorizeResourceAccess(session, "read", resourceOfficeId);
  if (!decision.allowed || session === null) {
    const reasonText = decision.reason ?? "session_missing";
    throw new Error(`Acesso negado ao escopo do escritório (${reasonText}).`);
  }
  return session;
}
