# ADR-005: Initial Service Communication Strategy

- **Status:** Proposed
- **Date:** 2026-12-17
- **Decision scope:** Cross-service communication

## Context

The platform has independent components, including an Ingestor that may operate over unreliable network links. Communication must support recovery and avoid coupling services to each other's internal implementation.

## Proposed direction

Begin with explicit authenticated interfaces and durable local buffering for the Ingestor. Select synchronous APIs or asynchronous messaging per use case. Do not introduce a message broker before requirements establish its value.

## Alternatives to evaluate

- HTTP APIs with batch ingestion and acknowledgements.
- Streaming transport.
- Durable message broker.
- Hybrid request/response and event-driven architecture.

## Consequences

Protocol, broker, schema evolution, retry semantics, and delivery guarantees remain open. Ingestion must be designed for retry and idempotency regardless of transport.
