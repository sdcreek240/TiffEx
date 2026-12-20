# ADR-002: Raw Tick-Level Market Data as the Initial Acquisition Objective

- **Status:** Accepted
- **Date:** 2026-12-17
- **Decision scope:** Market-data acquisition objective

## Context

The platform is intended to support future research, strategy evaluation, and backtesting. Collecting only pre-aggregated candles may discard information required by future use cases.

## Decision

The initial acquisition objective is raw tick-level forex market data. Tick observations are the primary collected data. OHLC candles and other aggregates are derived datasets and must not silently replace source ticks.

## Consequences

- Storage and throughput requirements may be substantial.
- Provider semantics, licensing, retention rights, and historical availability must be investigated.
- The data model must preserve source provenance and timestamp distinctions.
- Storage design must be benchmarked against realistic volume estimates.
- Tick collection does not imply that every provider exposes identical tick semantics or complete market-wide trade data.
