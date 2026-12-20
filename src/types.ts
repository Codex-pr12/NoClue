export type Role = 'owner' | 'reviewer';

export type View = 'landing' | 'login' | 'owner' | 'upload' | 'reviewer' | 'privacy';

export type FindingStatus =
  | 'ai_flagged'
  | 'under_review'
  | 'verified'
  | 'rejected'
  | 'recovered';

export interface SourceLine {
  ref: string;
  text: string;
}

export interface SourceDoc {
  id: string;
  name: string;
  fileName: string;
  lines: SourceLine[];
}

export interface AuditEntry {
  at: string;
  actor: string;
  action: string;
}

export interface Finding {
  id: string;
  outlet: string;
  title: string;
  what: string;
  why: string;
  amount: number;
  sourceDocId: string;
  sourceLineRefs: string[];
  orderRefs: string[];
  disputeMessage: string;
  rule: string;
  confidence: number;
  status: FindingStatus;
  amountEditedByReviewer?: boolean;
  reviewerNotes: { author: string; text: string; askedClient?: boolean }[];
  recoverySteps: string[];
  verifiedBy?: string;
}

export interface DemoState {
  loaded: boolean;
  consented: boolean;
  loadedAt?: number;
  docs: SourceDoc[];
  findings: Finding[];
  auditLog: AuditEntry[];
}
