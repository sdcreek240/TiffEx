# Terminology and Naming

**Version:** 0.1

## Project and component names

| Name | Meaning |
|---|---|
| Tiffex | The overall platform and repository/project name |
| Market Data Ingestor | Independent forex market-data acquisition component |
| Trading Console | User-facing frontend |
| Core API | Application backend and API |
| Trading Engine | Strategy, risk, and execution runtime |

Repository/service identifiers use lowercase kebab-case:

- `market-data-ingestor`
- `trading-console`
- `core-api`
- `trading-engine`

## Trading and market-data terminology

| Term | Definition |
|---|---|
| Instrument | A tradable market instrument, such as EUR/USD |
| Tick | A discrete market-data observation/update received from a source; exact semantics depend on provider |
| Quote | A bid/ask price observation |
| Bid | Price at which the market participant may sell, subject to provider/broker terms |
| Ask | Price at which the market participant may buy, subject to provider/broker terms |
| Spread | Difference between ask and bid |
| OHLC | Open, High, Low, Close aggregate over a defined interval |
| Timeframe | Interval used for aggregation, e.g. M1, M5, H1 |
| Strategy | Logic that evaluates information and proposes trading opportunities |
| Signal | A strategy's proposed trading intent/opportunity |
| Risk validation | Evaluation of a proposed trade against risk rules |
| Order | Instruction submitted to a broker or execution venue |
| Execution / Fill | Broker/venue-confirmed execution of some or all of an order |
| Position | Resulting market exposure, as represented by the broker/account model |
| Broker Adapter | Integration boundary for a broker or trading platform |

A signal, order, execution, and position are distinct concepts and must not be used interchangeably.

## Naming conventions

- Services and repositories: lowercase kebab-case.
- C++ types: project convention to be selected in coding standards; use consistent names.
- API resources: consistent plural nouns and explicit versioning policy.
- Timestamps: UTC internally, with explicit field names distinguishing source/event time from receive/ingestion time.
- Instrument identifiers: canonical format to be specified; preserve provider-specific symbols separately.
