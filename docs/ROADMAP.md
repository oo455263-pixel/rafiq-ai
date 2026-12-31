# RAFIQ AI — Roadmap

This roadmap describes intended work, not a claim that these features already exist. Each phase must have acceptance tests before being marked complete.

## Phase 0 — Foundation and inventory
- [x] Preserve the original single-file prototype locally.
- [x] Create the Next.js application foundation.
- [x] Create the independent Supabase project and initial core schema.
- [x] Establish authentication and workspace creation.
- [ ] Add repository CI, formatting and baseline checks.
- [ ] Document environment setup without committing secrets.

## Phase 1 — Workspace conversation
- [ ] Make the conversation the primary workspace experience.
- [ ] Support conversation history, titles, archive and search.
- [ ] Persist messages with provider/model metadata.
- [ ] Add streaming, cancellation, retry and clear error states.
- [ ] Keep administration and provider configuration in separate sections.

## Phase 2 — RAFIQ CORE and provider router
- [ ] Define typed provider adapter contracts.
- [ ] Implement provider credential storage/references securely.
- [ ] Add model capability catalog and health checks.
- [ ] Route by capability, latency, availability and configurable cost policy.
- [ ] Add safe fallback, timeouts, cooldowns and usage telemetry.
- [ ] Add per-workspace limits and transparent usage reporting.

## Phase 3 — Memory and projects
- [ ] Build memory capture, retrieval, review and correction.
- [ ] Add project spaces and project-specific context.
- [ ] Track source and confidence for extracted memories.
- [ ] Add pinning, expiry/retention and user-controlled deletion.
- [ ] Test workspace isolation and RLS policies.

## Phase 4 — Tasks and specialist agents
- [ ] Add task queue, progress, cancellation and retry.
- [ ] Implement research, coding, analysis and editing agents.
- [ ] Use structured agent outputs and evidence.
- [ ] Add approval gates and audit history.
- [ ] Prevent agents from escalating their own permissions.

## Phase 5 — Files and multimodal
- [ ] Secure file upload and library.
- [ ] PDF and office document extraction.
- [ ] Image understanding and image editing workflows.
- [ ] Audio transcription, speech and translation.
- [ ] Video understanding, summaries and clip workflows.
- [ ] Async processing, quotas, progress and artifact provenance.

## Phase 6 — Web research and tools
- [ ] Search and retrieve web sources with citations.
- [ ] Tool registry with schemas, permissions and timeouts.
- [ ] Browser workflows only within permitted scopes.
- [ ] Source quality and freshness indicators.

## Phase 7 — Desktop agent
- [ ] Evaluate Tauri vs Electron against security and platform needs.
- [ ] Start with read-only project inspection.
- [ ] Add test/build execution with explicit user approval.
- [ ] Add reviewed file edits, diffs, backups and rollback.
- [ ] Add scoped shell and filesystem permissions.

## Phase 8 — External integrations
- [ ] Official APIs and OAuth where available.
- [ ] Drafting and scheduling workflows.
- [ ] Explicit confirmation before publishing or spending.
- [ ] Rate limits, platform policy compliance and audit logs.

## Ongoing quality gates
- Security and privacy review for every new capability.
- Unit, integration and end-to-end tests.
- Accessibility and responsive Arabic RTL UX.
- Performance budgets and observability.
- License review for dependencies and reused components.
- Document actual status; never mark a feature complete from UI alone.

## Candidate high-value additions to evaluate
- Context budget manager and prompt assembly diagnostics.
- Model/provider evaluation bench using repeatable task sets.
- Conversation/project export and portable backups.
- Task dependency graph and resumable workflows.
- Retrieval quality feedback ("useful / irrelevant") for memory.
- Cost and latency dashboard with per-task breakdown.
- Sandboxed code execution for untrusted input.
- Secrets rotation reminders and permission review.
