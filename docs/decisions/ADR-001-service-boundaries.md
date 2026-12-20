# ADR-001: Primary Service Boundaries

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decision scope:** Initial platform architecture

## Context

Tiffex needs independent market-data acquisition, user-facing presentation, application backend capabilities, and trading operations. Combining these responsibilities would create unnecessary coupling and make independent deployment and failure isolation harder.

## Decision

Establish four primary components:

1. Market Data Ingestor (`market-data-ingestor`)
2. Trading Console (`trading-console`)
3. Core API (`core-api`)
4. Trading Engine (`trading-engine`)

Each component has a documented primary responsibility. Internal modules do not automatically become separate services.

## Alternatives considered

- One monolithic application.
- A large number of independently deployed microservices from the outset.
- Four primary components with modular internal architecture.

## Consequences

- Component boundaries and contracts must be documented.
- Independent deployment and failure behaviour must be designed.
- Data ownership and cross-service communication require further decisions.
- The architecture can evolve without requiring every internal module to become a service.
