# ADR-004: Initial Market-Data Storage Direction

- **Status:** Proposed
- **Date:** 2026-12-17
- **Decision scope:** Persistence technology

## Context

Tiffex needs relational application data and potentially high-volume time-series market data. Tick-level volume and query patterns are not yet quantified.

## Proposed direction

Use PostgreSQL as the initial relational database candidate. Evaluate whether standard PostgreSQL features are sufficient or whether a time-series extension, partitioning, separate analytical storage, or another design is justified.

## Alternatives to evaluate

- PostgreSQL with time partitioning and suitable indexes.
- PostgreSQL with a time-series extension.
- Separate write-optimised and analytical storage.
- Other specialised time-series/columnar systems if measured requirements justify them.

## Consequences

No final market-data schema, partition interval, retention policy, or database topology is approved by this ADR. Gather provider tick-rate estimates, instrument counts, retention requirements, query patterns, and recovery targets first.
