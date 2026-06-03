export type TransactionState =
  | "SUBMITTED"
  | "PROCESSED"
  | "CONFIRMED"
  | "FINALIZED"
  | "FAILED";

export type FailureType =
  | "BLOCKHASH_EXPIRED"
  | "BUNDLE_DROPPED"
  | "SIMULATION_FAILED"
  | "LEADER_SKIPPED";

export type ExecutionSource =
  | "RPC"
  | "JITO"
  | "AI_RETRY";

export interface TransactionEvent {
  signature: string;
  state: TransactionState;
  slot: number;
  timestamp: number;
  retry_count: number;
  failure_type?: FailureType | "TIMEOUT";
  source: ExecutionSource;
  tip_multiplier?: number;
  recovery_reason?: string;
}

// Additional interface for the dual-lane timeline view
export interface DualLaneTrace {
  id: string;
  baselineEvents: TransactionEvent[];
  stieEvents: TransactionEvent[];
  status: "IN_PROGRESS" | "COMPLETED" | "FAILED";
}
