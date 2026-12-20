# Communication Contracts

**Version:** 0.1  
**Status:** Ingestor WebSocket direction confirmed; other protocols deferred

## Principles

- Cross-component interfaces must be explicit, documented, and versioned.
- Authenticate service-to-service communication and apply least privilege.
- Define request limits, timeouts, retry policy, error semantics, and idempotency behaviour.
- Do not assume a network timeout means the remote operation did not happen.
- Avoid exposing internal database schemas as service contracts.
- Prefer simple request/response interfaces initially where they meet requirements.
- Introduce asynchronous messaging when decoupling, throughput, fan-out, or delivery semantics justify it.

## Initial communication direction

- Trading Console to Core API: application API; protocol and client details to be confirmed.
- Market Data Ingestor to consumers: versioned WebSocket interface for live events, historical batches and collection requests. Consumers acknowledge durably processed live events and resume from stored positions. Message schemas and checkpoint implementation remain to be finalised.
- Trading Engine to market data: a dedicated consumption interface to be designed around latency, throughput, and recovery requirements.
- Trading Engine to broker: broker-specific adapter boundary; MT5 integration approach deferred.
- Core API to Trading Engine: explicit control/configuration interface, not a dependency for the engine's critical execution loop unless a particular operation requires it.

## Deferred

Other service protocols, message broker and schema registry remain open. The Ingestor WebSocket message schemas, limits and error codes require implementation design. See the [Ingestor design](../services/market-data-ingestor.md).
