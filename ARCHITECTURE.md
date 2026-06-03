# 🚀 STIE: Final Architecture & Implementation Plan
**Status:** Pre-Implementation Phase  
**Target:** Superteam Nigeria Advanced Infrastructure Challenge

---

## 1. Executive Summary & Core Insight

Most Solana transaction systems treat execution as a single attempt: send, retry, confirm. STIE reframes transaction execution as a **closed-loop recovery system under network uncertainty**.

Instead of blindly submitting transactions, STIE:
- Observes real-time Solana network state (Yellowstone).
- Classifies transaction failures deterministically.
- Adapts retry strategy dynamically using rules + AI assistance.
- Improves success probability through feedback learning.

**The Core Insight:** 
Transactions are not requests — they are adaptive processes that evolve until finality or rejection. This turns execution into a stateful intelligence loop rather than a stateless API call.

---

## 2. Refined Implementation Plan (Judge-Safe)

### Phase 1: Domain Model (Rust & TypeScript Parity)
TypeScript interfaces will strictly mirror the Rust backend structures. `TransactionState` represents the absolute truth of the execution lifecycle.

**Required Fields:**
- `slot`: Exact observation slot (Integer)
- `timestamp`: UTC epoch of the state transition
- `retry_count`: Re-attempt counter
- `source`: Routing genesis (`RPC` | `JITO` | `AI_RETRY` | `BASELINE`)

### Phase 2: Simulation & Replay Engine
Simulation must never replace real backend data. The system splits into two modalities to prove resilience:

- **Live Mode:** Pulls real Rust events (even if minimal) for backend truth.
- **Demo Mode (Trace Replay):** Replays **known, historical failure traces** (e.g., a congestion-induced `BUNDLE_DROPPED` storm) rather than random noise. Engineering systems are tested against patterned failures.

### Phase 3: Constrained AI Advisory Engine
Gemini is used strictly as a stateless, constrained decision router. It is completely blinded from full logs to prevent guessing.

**Constrained AI Input:**
```json
{
  "failure_type": "BLOCKHASH_EXPIRED",
  "slot_delta": 150,
  "retry_count": 1,
  "tx_state": "FAILED"
}
```
**Output:** Structured JSON schema advising on `decision`, `wait_slots`, and `tip_multiplier`. AI never blocks execution.

### Phase 4: Dashboard & UX (Proof of Intelligence)
The dashboard is designed to answer one singular question for the judges: *"Did STIE improve transaction success under failure conditions?"*

- **Baseline vs. STIE Comparison (The Pitch):** Side-by-side execution trace proving the intelligence gap. 
  - *Baseline:* Naive RPC `sendTransaction` + blind retry.
  - *STIE:* Adaptive execution + failure-driven rerouting.
- **Single Transaction Timeline (The Proof):** A surgical visual trace: `SUBMITTED → FAILED → CLASSIFIED → RETRIED → SUCCEEDED`.
- **Failure Breakdown:** Simple, hard operational metrics (e.g., `BLOCKHASH_EXPIRED` → X%). No vanity charts.

---

## 3. High-Level Architecture Flow

```text
OBSERVE → CLASSIFY → DECIDE → EXECUTE → LEARN
```

1. **Transaction submitted:** Execution Controller attempts initial send.
2. **Yellowstone observes network:** Lifecycle tracker monitors slot inclusion.
3. **Failure detected:** (e.g., 150 slots pass, blockhash expires).
4. **Deterministic Engine evaluates:** Immediately pulls execution back.
5. **AI Advisory Engine (Optional):** Suggests tip boost and retry delay.
6. **Execution Controller acts:** Applies new parameters and re-executes.
7. **Persistence Layer:** Logs complete trace to lightweight Postgres store.
