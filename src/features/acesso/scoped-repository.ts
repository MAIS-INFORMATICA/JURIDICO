import { authorizeCollectionAction, authorizeResourceAccess } from "@/features/acesso/policy";
import type {
  AccessDecision,
  ActionKind,
  AuditTrailEvent,
  ScopedCreateInput,
  ScopedFileResource,
  ScopedLookup,
  ScopedRecord,
  ScopedRepositoryResult,
  ScopedUpdateInput,
  SessionContext,
} from "@/features/acesso/types";
import type { DemoOfficeId } from "@/features/shared/types";

export interface ScopedRepositoryAdapter<T extends ScopedRecord> {
  getById: (session: SessionContext | null, id: string) => ScopedRepositoryResult<T>;
  search: (session: SessionContext | null, query: string) => ScopedRepositoryResult<ReadonlyArray<T>>;
  create: (session: SessionContext | null, input: ScopedCreateInput<T>) => ScopedRepositoryResult<T>;
  update: (session: SessionContext | null, id: string, input: ScopedUpdateInput) => ScopedRepositoryResult<T>;
  exportRows: (session: SessionContext | null) => ScopedRepositoryResult<ReadonlyArray<T>>;
  readFile: (session: SessionContext | null, id: string) => ScopedRepositoryResult<ScopedFileResource>;
  getAuditTrail: () => ReadonlyArray<AuditTrailEvent>;
}

function cloneWithOffice<T extends ScopedRecord>(record: T, officeId: DemoOfficeId, label?: string): T {
  const patch = label === undefined ? { officeId } : { officeId, label };
  return Object.assign({}, record, patch);
}

/**
 * Cria repositório em memória com isolamento estrito por escritório e trilha de auditoria.
 * @param seed Registros iniciais multi-escritório para simulação em memória.
 * @returns Adaptador de repositório com validação server-side simulada por sessão.
 */
export function createInMemoryScopedRepository<T extends ScopedRecord>(
  seed: ReadonlyArray<T>,
): ScopedRepositoryAdapter<T> {
  const records: Array<T> = [...seed];
  const auditTrail: Array<AuditTrailEvent> = [];

  function log(session: SessionContext | null, decision: AccessDecision, resourceId: string | null): void {
    auditTrail.push({
      eventId: `audit-${String(auditTrail.length + 1)}`,
      timestamp: new Date().toISOString(),
      action: decision.action,
      allowed: decision.allowed,
      reason: decision.reason,
      userId: session === null ? null : session.userId,
      sessionOfficeId: decision.sessionOfficeId,
      resourceOfficeId: decision.resourceOfficeId,
      resourceId,
    });
  }

  function fail<U>(session: SessionContext | null, decision: AccessDecision, resourceId: string | null): ScopedRepositoryResult<U> {
    log(session, decision, resourceId);
    return { ok: false, data: null, decision };
  }

  function ok<U>(session: SessionContext, decision: AccessDecision, data: U, resourceId: string | null): ScopedRepositoryResult<U> {
    log(session, decision, resourceId);
    return { ok: true, data, decision };
  }

  function resolveScoped(session: SessionContext | null, action: ActionKind, id: string): ScopedLookup<T> {
    const base = authorizeCollectionAction(session, action);
    if (!base.allowed || session === null) {
      return { decision: base, index: -1, record: null };
    }
    const index = records.findIndex((item) => item.id === id);
    const matched = records[index];
    if (matched === undefined) {
      const notFound: AccessDecision = { allowed: false, reason: "record_not_found", action, sessionOfficeId: session.officeId, resourceOfficeId: null };
      return { decision: notFound, index: -1, record: null };
    }
    const scoped = authorizeResourceAccess(session, action, matched.officeId);
    return scoped.allowed ? { decision: scoped, index, record: matched } : { decision: scoped, index: -1, record: null };
  }

  return {
    getById(session, id) {
      const { decision, record } = resolveScoped(session, "read", id);
      if (!decision.allowed || record === null || session === null) {
        return fail(session, decision, id);
      }
      return ok(session, decision, record, id);
    },
    search(session, query) {
      const decision = authorizeCollectionAction(session, "search");
      if (!decision.allowed || session === null) {
        return fail(session, decision, null);
      }
      const term = query.trim().toLowerCase();
      const rows = records.filter(
        (item) =>
          item.officeId === session.officeId &&
          (term.length === 0 || item.label.toLowerCase().includes(term) || item.id.toLowerCase().includes(term)),
      );
      return ok(session, decision, rows, null);
    },
    create(session, input) {
      const decision = authorizeCollectionAction(session, "create");
      if (!decision.allowed || session === null) {
        return fail(session, decision, input.record.id);
      }
      const existing = records.find((item) => item.id === input.record.id);
      if (existing !== undefined && existing.officeId !== session.officeId) {
        return fail(session, authorizeResourceAccess(session, "create", existing.officeId), input.record.id);
      }
      const persisted = cloneWithOffice(input.record, session.officeId);
      records.push(persisted);
      return ok(session, decision, persisted, persisted.id);
    },
    update(session, id, input) {
      const { decision, index, record } = resolveScoped(session, "update", id);
      if (!decision.allowed || record === null || session === null) {
        return fail(session, decision, id);
      }
      const updated = cloneWithOffice(record, session.officeId, input.label);
      records[index] = updated;
      return ok(session, decision, updated, id);
    },
    exportRows(session) {
      const decision = authorizeCollectionAction(session, "export");
      if (!decision.allowed || session === null) {
        return fail(session, decision, null);
      }
      return ok(session, decision, records.filter((item) => item.officeId === session.officeId), null);
    },
    readFile(session, id) {
      const { decision, record } = resolveScoped(session, "file:read", id);
      if (!decision.allowed || record === null || session === null) {
        return fail(session, decision, id);
      }
      const file: ScopedFileResource = { recordId: record.id, officeId: record.officeId, storageKey: `${record.officeId}/${record.id}/documento.pdf` };
      return ok(session, decision, file, id);
    },
    getAuditTrail() {
      return [...auditTrail];
    },
  };
}
