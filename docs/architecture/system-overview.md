# System Overview

**Document version:** 0.1  
**Status:** Initial architecture baseline

## 1. Purpose

Tiffex is a modular forex market-data and trading platform. Its initial objective is reliable acquisition and presentation of raw tick-level market data. Later capabilities may include historical analysis, strategy development, backtesting, model inference, risk management, and automated trade execution.

The architecture must support independent operation and deployment of its primary components while avoiding unnecessary distributed-system complexity.

## 2. Primary components

### Market Data Ingestor (`market-data-ingestor`)

An independently deployable data acquisition process. It connects to external market-data providers, receives raw ticks, preserves source information, validates and normalises data, buffers data durably, and delivers it to the platform.

It must be capable of running on the same host as the platform or on a separate machine, including a low-power edge device, subject to measured resource requirements.

### Trading Console (`trading-console`)

The user-facing frontend. Initially it displays collected market data and system/ingestion health. It may later provide administrative dashboards, account management, strategy monitoring, and trading operations.

It must not own authoritative business or trading logic.

### Core API (`core-api`)

The application-facing backend. It owns application-level identity, accounts, permissions, configuration, controlled ingestion interfaces, and application operations. It provides documented interfaces to the frontend and other authorised components.

It is not the trading execution runtime.

### Trading Engine (`trading-engine`)

An independently operable trading system. Its eventual responsibilities include consuming market data, evaluating strategies, applying risk controls, managing order lifecycles, integrating with brokers/platforms such as MetaTrader 5, and reconciling executions and positions.

It must not depend on the frontend being online to manage its operational responsibilities.

## 3. Logical context

External market-data providers supply market observations to the Market Data Ingestor. The Ingestor delivers accepted data through a controlled platform interface. The platform persists and exposes market data for authorised consumers.

The Trading Console communicates with the Core API. The Trading Engine consumes market data through an explicitly designed interface and communicates with broker systems through broker-specific adapters.

The exact physical deployment topology and data transport are deferred.

## 4. Architectural principles

- Independent deployment does not imply that every module must be a separate process.
- Prefer modular internal designs within each service.
- Keep service responsibilities cohesive and boundaries explicit.
- Use versioned contracts for cross-service communication.
- Design ingestion and execution operations for retries and duplicate delivery.
- Make failures detectable and recovery behaviour explicit.
- Preserve source provenance and timestamps for market data.
- Do not let model or research workloads compromise live execution.
- Introduce infrastructure only when requirements justify it.

## 5. Scope boundaries

The initial baseline covers architecture and data acquisition direction. It does not select a provider, broker, final database layout, message broker, deployment platform, or production availability topology.
