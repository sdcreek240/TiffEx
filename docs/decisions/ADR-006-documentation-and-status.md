# ADR-006: Architecture Documentation and Decision Status

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decision scope:** Project governance

## Context

Multiple service designs will evolve in parallel. Without a shared source of truth, separate discussions and implementations can introduce conflicting assumptions.

## Decision

The repository's `docs/` directory is the source of truth for architecture and engineering decisions. Significant decisions are recorded as ADRs. Service-specific documentation must remain consistent with the central architecture.

Use the statuses Accepted, Proposed, Deferred, and Superseded. A proposal must not be represented as an accepted decision.

## Consequences

Documentation is part of the implementation workflow and must be updated with material architecture changes.
