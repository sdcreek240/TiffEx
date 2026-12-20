# Tiffex

A modular forex market-data and trading platform, designed for reliable tick-level data acquisition, analysis, and eventual automated trading.

Tiffex is being developed in stages. The initial focus is on establishing dependable market-data infrastructure, a clean service architecture, and a useful monitoring interface. Strategy research and automated execution will follow once the data and operational foundations are trustworthy.

## Core components

| Component | Directory / identifier | Responsibility |
|---|---|---|
| Market Data Ingestor | `market-data-ingestor` | Acquires, validates, buffers, and delivers raw forex tick data. |
| Trading Console | `trading-console` | Frontend for market data, monitoring, administration, and trading operations. |
| Core API | `core-api` | Application API, identity, accounts, configuration, and controlled service integration. |
| Trading Engine | `trading-engine` | Strategy evaluation, risk controls, broker integration, and trade execution. |

## Architectural priorities

- Correctness and data integrity.
- Reliability, fault isolation, and recoverability.
- Clear service boundaries and versioned contracts.
- Performance where measured workloads require it.
- Simplicity and maintainability over unnecessary infrastructure.

## Documentation

Architecture documentation, service designs, standards, and Architecture Decision Records (ADRs) live in [`docs/`](docs/).

**Current documentation baseline:** v0.1 — initial architecture direction. Some technology and deployment choices remain deliberately open.

## Development setup

The repository uses pnpm for shared commands, vcpkg for C++ dependencies and CMake for builds. The first implementation is the Market Data Ingestor. Other services remain planned.

See [Development Setup](docs/development-setup.md) for prerequisites and commands.
