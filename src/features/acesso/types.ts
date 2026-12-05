import type { DemoOfficeId, DemoRole } from "@/features/shared/types";

export type ActionKind =
  | "read"
  | "search"
  | "create"
  | "update"
  | "export"
  | "file:read"
  | "file:upload";

export type AccessDenialReason =
  | "session_missing"
  | "session_revoked"
  | "global_admin_blocked"
  | "cross_office_forbidden"
  | "role_not_permitted"
  | "record_not_found";

export interface SessionContext {
  readonly userId: string;
  readonly officeId: DemoOfficeId;
  readonly role: DemoRole;
  readonly revoked: boolean;
  readonly isGlobalAdmin: boolean;
}

export interface AccessDecision {
  readonly allowed: boolean;
  readonly reason: AccessDenialReason | null;
  readonly action: ActionKind;
  readonly sessionOfficeId: DemoOfficeId | null;
  readonly resourceOfficeId: DemoOfficeId | null;
}

export interface AuditTrailEvent {
  readonly eventId: string;
  readonly timestamp: string;
  readonly action: ActionKind;
  readonly allowed: boolean;
  readonly reason: AccessDenialReason | null;
  readonly userId: string | null;
  readonly sessionOfficeId: DemoOfficeId | null;
  readonly resourceOfficeId: DemoOfficeId | null;
  readonly resourceId: string | null;
}

export interface ScopedRecord {
  readonly id: string;
  readonly officeId: DemoOfficeId;
  readonly label: string;
}

export interface ScopedCreateInput<T extends ScopedRecord> {
  readonly record: T;
  readonly untrustedOfficeId?: string;
}

export interface ScopedUpdateInput {
  readonly label: string;
  readonly untrustedOfficeId?: string;
}

export interface ScopedFileResource {
  readonly recordId: string;
  readonly officeId: DemoOfficeId;
  readonly storageKey: string;
}

export interface ScopedLookup<T extends ScopedRecord> {
  readonly decision: AccessDecision;
  readonly index: number;
  readonly record: T | null;
}

export type ScopedRepositoryResult<T> =
  | { readonly ok: true; readonly data: T; readonly decision: AccessDecision }
  | { readonly ok: false; readonly data: null; readonly decision: AccessDecision };
