# Trading Engine

**Identifier:** `trading-engine`  
**Version:** 0.1  
**Status:** Initial service design

## Mission

Operate the platform's trading lifecycle: consume market data, evaluate strategies, validate risk, manage orders and positions, integrate with brokers, and reconcile actual broker state.

Automated live trading is a later capability. Initial development must support simulation and paper trading.

## Logical modules

- Market Data Consumer
- Strategy Runtime
- Signal Management
- Risk Engine
- Portfolio and Position Manager
- Execution Manager
- Broker Adapters
- Order and Position Reconciliation
- Backtesting and Simulation
- Model Runtime and Model Lifecycle Integration

These are logical boundaries, not a commitment to separate deployable services.

## Critical flow

`Market Data → Strategy Evaluation → Signal → Risk Validation → Execution Manager → Broker Adapter → Broker`

A strategy or model must not submit orders directly. Every proposed trade must pass through the risk and execution boundaries.

## Reliability requirements

- Persist order lifecycle state.
- Protect against duplicate submissions.
- Treat timeouts as ambiguous outcomes until reconciled.
- Reconcile local orders and positions with broker state.
- Recover safely after process restart or connectivity loss.
- Detect stale or invalid market data.
- Provide an emergency halt mechanism.
- Keep auditable records of decisions, risk checks, requests, and broker responses.

## Workload isolation

Model training, large-scale backtests, and research workloads must not starve or destabilise live execution. Separate processes or compute resources may be required.

## Language direction

C++ is a preferred candidate for latency-sensitive execution, market-data processing, and performance-critical runtime components. Python remains a candidate for research, experimentation, and ML ecosystem integration. The final language and process boundaries must be decided from workload requirements, library compatibility, deployment constraints, and benchmarks.

## Broker integration

Broker connectivity must sit behind an adapter boundary. MetaTrader 5 is a candidate integration, not an architectural dependency. Its terminal, operating-system, API, and bridge-process constraints require investigation before selecting the integration design.

## Deferred

- Broker and account model.
- MT5 integration mechanism.
- Strategy API and plugin model.
- Order state machine and persistence ownership.
- Risk limits and configuration model.
- Backtesting fidelity and market-impact assumptions.
- Model serving and versioning.
- Execution latency and availability targets.
