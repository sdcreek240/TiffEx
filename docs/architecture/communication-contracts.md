# Communication Contracts

**Version:** 0.1  
**Status:** Initial principles; protocols deferred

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
- Market Data Ingestor to platform: controlled ingestion interface with durable local buffering and acknowledgement.
- Trading Engine to market data: a dedicated consumption interface to be designed around latency, throughput, and recovery requirements.
- Trading Engine to broker: broker-specific adapter boundary; MT5 integration approach deferred.
- Core API to Trading Engine: explicit control/configuration interface, not a dependency for the engine's critical execution loop unless a particular operation requires it.

## Deferred

REST, WebSocket, streaming protocol, message broker, schema registry, and transport encryption/configuration details will be selected after use cases and operational constraints are documented.
