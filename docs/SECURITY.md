# RAFIQ AI — Security Baseline

## Secrets
- Never commit `.env`, `.env.local`, access tokens, provider keys, database passwords, service-role keys or private certificates.
- Keep secrets on trusted server-side infrastructure.
- Use placeholders in examples and rotate any credential exposed accidentally.

## Authorization
- Authenticate every request.
- Verify workspace membership and role on the server for every workspace-scoped operation.
- Keep RLS enabled and test policies for both allowed and denied access.
- Do not rely on hidden UI controls as authorization.

## Tool execution
- Apply least privilege and explicit allowlists.
- Require approval for destructive, external, financial or public actions.
- Log actor, action, target and outcome without logging secrets.
- Use timeouts, quotas, cancellation and idempotency where appropriate.

## Files
- Validate size, MIME type and actual file content.
- Generate storage names; do not trust user-supplied paths.
- Enforce workspace ownership on reads and writes.
- Treat uploaded content and retrieved web content as untrusted input.

## AI-specific risks
- Treat prompt injection in files and webpages as untrusted instructions.
- Separate system policy from retrieved content.
- Do not let model output directly authorize privileged operations.
- Validate tool arguments against schemas before execution.
- Require human review for consequential outputs.

## Release gate
A capability is not production-ready until its authorization, abuse cases, failure handling, tests and operational limits have been reviewed.
