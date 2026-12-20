# ADR-0001 — Use QuestDB for market data storage

**Status:** Accepted  
**Date:** 2026-12-20  
**Decision owner:** Tiffex project owner  
**Scope:** Market Data Ingestor

## Context

The Ingestor must independently collect live and historical forex observations, retain clean, deduplicated history indefinitely and serve it to Tiffex and statistical services. It must continue collecting while consumers are offline. The expected instrument count is large, and live writes must coexist with historical reads and backfill.

The primary deployment target is a Raspberry Pi 5 with 8 GB RAM. Development also takes place on a workstation. An external SSD will be added as storage needs grow. Actual tick rates, dataset sizes and latency targets have yet to be measured.

## Decision

Use **QuestDB** as the primary market data database. Store timestamped observations with their provider, instrument, source identity and quality metadata. Use time-range queries for historical delivery and continue serving live events through the Ingestor's WebSocket interface.

The Ingestor owns provider integration, validation, deduplication policy, collection jobs and consumer acknowledgements. QuestDB does not replace those responsibilities. The implementation must establish durable event identities and resumable delivery positions independently of source-time ordering.

Use a durability mode appropriate to the required power-loss guarantees. Verify when writes are on durable storage before acknowledging them to consumers. QuestDB's default commit mode does not wait for disk flushes. Its native deduplication requires WAL tables and includes the designated timestamp in the key. Design keys around verified provider identity and preserve legitimate repeated quotes.

The exact schema, delivery checkpoint persistence and any auxiliary operational-state store remain implementation decisions. Avoid adding another database unless the required state cannot be safely managed with the selected design.

## Alternatives and tradeoffs

| Alternative | Benefits | Costs and reason not selected |
| --- | --- | --- |
| SQLite | Embedded, simple deployment, transactional SQL and low operational overhead | Single writer; permanent tick history and concurrent large reads require careful indexing and benchmarking. A useful baseline for small operational state. |
| TimescaleDB | PostgreSQL SQL and time-based partitioning; flexible joins with metadata | Requires PostgreSQL and its extension, with additional deployment and resource considerations on the Pi. |
| RocksDB | Embedded C++ key/value engine and ordered keys; flexible write-heavy storage | Requires application-owned historical indexing, query and replay logic. |
| PostgreSQL | Mature relational queries, transactions and partitioning | Separate server and manual time-series design; less specialised for time-series workflows. |
| ClickHouse | Column-oriented analytics and ARM64 packages | Strong bulk analytical capabilities; replay, identity and operational checkpoints need separate design. |
| DuckDB | Embedded analytical SQL and convenient bulk analysis | Better suited to research scans than the primary continuously written delivery store. |
| Append-only log | Natural sequential replay and offset-based delivery | A custom log requires recovery, indexing, retention and historical query implementation. |

QuestDB was selected for its time-oriented SQL, time-partitioned storage and ARM64 deployment options. The choice prioritises continuous ingestion and time-range access while keeping deployment practical for the Pi. No comparative performance benchmark has yet been run.

## Consequences

- QuestDB runs as a separate database service and uses part of the Pi's memory, CPU and disk budget.
- The service must verify exact package compatibility, sustained ingestion, simultaneous history reads and backfill on the Pi 5.
- Durable acknowledgements and duplicate handling require explicit design and crash/power-loss tests. Timestamp and price alone cannot establish tick identity.
- Permanent history requires capacity monitoring, storage expansion and tested independent backups. An external SSD adds capacity and does not itself provide a backup.
- Historical data can be streamed in bounded batches to the statistical service. File exports remain optional.
- Provider rights must permit the intended collection, retention and delivery.

## Verification

Before production, benchmark representative sustained and burst rates on the Pi 5 with 8 GB RAM and the intended storage. Measure ingestion and query latency, replay and catch-up throughput, memory, disk growth and recovery time. Test duplicates, late arrivals, restarts, power loss and restore from backup. Record results and revisit this ADR if requirements cannot be met.

## References

- [QuestDB architecture](https://questdb.com/docs/architecture/questdb-architecture)
- [QuestDB ARM64 deployment](https://questdb.com/docs/deployment/systemd/)
- [QuestDB Raspberry Pi example](https://questdb.com/blog/create-iot-server-raspberry-pi/)
- [QuestDB deduplication](https://questdb.com/docs/concepts/deduplication/)
- [QuestDB durability and commit modes](https://questdb.com/docs/concepts/durability)
