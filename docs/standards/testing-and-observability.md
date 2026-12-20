# Testing and Observability Standards

**Version:** 0.1  
**Status:** Initial requirements

## Testing direction

Each service should have appropriate:
- Unit tests for deterministic business logic.
- Integration tests for databases, providers, brokers, and external interfaces.
- Contract tests for cross-service interfaces.
- Failure/recovery tests for retries, restarts, timeouts, and partial outages.
- Load and soak tests for continuous/high-throughput workloads.
- End-to-end tests for critical user and trading workflows.

Trading-related tests must include duplicate delivery, timeout ambiguity, partial fills, rejected orders, disconnections, restart recovery, and reconciliation scenarios where applicable.

## Observability

Services should emit structured logs, metrics, and traces where useful. Logs must include correlation identifiers across service boundaries without leaking secrets or sensitive credentials.

Initial operational metrics should include:
- Process health and restart count.
- CPU, memory, and resource saturation.
- Request/error/timeout rates.
- Queue depth and processing lag.
- Last successful provider receive and delivery.
- Data freshness and detected gaps.
- Trading order lifecycle and reconciliation status.

Health endpoints should distinguish process liveness from readiness to perform the service's intended work.

Specific monitoring stack and SLO thresholds are deferred.
