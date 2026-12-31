# RAFIQ AI — Architecture

## 1. High-level design

RAFIQ is organized around a server-side core. The web and desktop clients are interfaces; neither owns provider secrets nor the authoritative memory.

```text
Web UI / Desktop UI
        |
        v
Authenticated API boundary
        |
        v
RAFIQ CORE
  |       |        |        |
Router  Memory   Tasks    Policy
  |       |        |        |
Providers DB    Agents   Audit log
        |
        v
External tools and integrations
```

## 2. Core responsibilities

- Authenticate the user and resolve workspace membership.
- Load only the context required for the current task.
- Select a provider/model using capability, availability, latency, cost and policy constraints.
- Run tools and agents with scoped permissions.
- Persist messages, task state, outcomes and audit events.
- Request approval before consequential or externally visible actions.

## 3. Provider system

Each provider adapter should implement a shared contract for:
- listing or validating supported models where available;
- capability declarations (text, vision, audio, structured output, tools);
- request/response normalization;
- timeout, cancellation and error classification;
- usage and latency reporting.

The router should use explicit capability requirements and configurable policy. Fallback must not silently change task intent or bypass safety/approval requirements. Provider credentials remain server-side and are referenced through secret identifiers, never stored as plaintext in ordinary application tables.

## 4. Memory

Memory is application-owned and provider-independent.

Memory categories include preferences, facts, decisions, project context and workflows. Retrieval should consider workspace boundaries, relevance, recency, importance and user controls. The system must distinguish confirmed facts from inferred summaries and preserve source/provenance where practical.

Memory is not a dump of every conversation into every prompt. Use scoped retrieval, retention controls and review mechanisms.

## 5. Agents and tasks

Agents are specialized workers, not independent authorities. A task has:
- an owner and workspace;
- a clear objective and input context;
- status, priority and optional schedule;
- required capabilities and permission scope;
- progress events, output and errors;
- approval checkpoints for sensitive actions.

Agents should return structured results and evidence. The core remains responsible for policy, permissions and final state transitions.

## 6. Data boundaries

- Every workspace-owned record must be scoped by workspace membership.
- Supabase RLS is defense in depth, not a replacement for server-side authorization.
- Service credentials must never be shipped to client bundles.
- File access must validate ownership, type, size and storage path.
- Audit logs should record security-relevant actions without unnecessarily copying secrets or sensitive payloads.

## 7. Multimodal pipeline

Treat ingestion, understanding, transformation and export as separate capabilities:
1. validate and store the input;
2. extract metadata and safe previews;
3. run the relevant model/tool;
4. store derived artifacts with provenance;
5. let the user review and export.

Video and audio processing should be asynchronous jobs with limits, progress, cancellation and cost visibility.

## 8. Desktop agent

Desktop execution must be opt-in and scoped to selected folders/actions. Start with read-only inspection and test execution. Require confirmation for writes, deletion, shell commands with side effects, network actions and external publishing. Maintain an action log and provide rollback where technically possible.

## 9. Evolution

Prefer small packages with explicit contracts. Avoid premature microservices. Keep architecture docs synchronized with implemented code and migrations.
