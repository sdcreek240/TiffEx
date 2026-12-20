# Market Data Ingestor

**Identifier:** `market-data-ingestor`  
**Version:** 1.0  
**Status:** Initial design baseline  
**Scope:** Tiffex market data acquisition and delivery

## Mission

Independently acquire forex market data from external providers, preserve source provenance, validate and normalise observations, buffer them durably, and deliver live and historical data to Tiffex through a low-latency WebSocket interface.

The Ingestor owns acquisition and its local recovery state. It does not generate trading signals, make trading decisions, submit orders, or manage user accounts.

## Deployment and boundaries

The service must run independently of the Core API and its database. The primary deployment target is a Raspberry Pi 5 with 8 GB RAM. Development may use a workstation, and a dedicated host may also run the service. An external SSD is planned for capacity expansion. It must be possible to operate with the Core API offline until local storage limits are reached.

The Core or another authorised Tiffex consumer connects to the Ingestor's delivery interface to read data or request collection for an instrument and historical interval. The Ingestor owns its historical store independently of downstream availability. Consumers acknowledge live delivery only after durably processing it where required. Provider feeds and Tiffex delivery are separate connections. One provider's observations must never be presented as another provider's data.

Logical modules may run in one process initially.

1. Provider adapters and session lifecycle
2. Raw capture and provenance
3. Normalisation and validation
4. Durable local event buffer
5. Live delivery and historical replay
6. Backfill and gap coordination
7. Health, metrics and lifecycle management

## Design decisions

| Area | V1.0 baseline | Qualification |
| --- | --- | --- |
| Market scope | Forex bid/ask quotes | Trades, candles and depth are distinct data types, not interchangeable with quotes |
| Local storage | QuestDB for permanent market history | Accepted in [ADR-0001](../decisions/0001-use-questdb-for-market-data-storage.md); delivery checkpoints require application design |
| Delivery | WebSocket with versioned messages and explicit acknowledgements | Application-level replay and durable consumer checkpoints are required |
| Delivery guarantee | At least once for committed, retained events | Consumers must deduplicate; upstream gaps remain possible |
| Language | C++ preferred | Confirm compiler, provider SDKs, libraries and target hardware in a prototype |
| Initial sources | Evaluate Dukascopy historical exports, OANDA pricing and Twelve Data | No provider is approved until rights and technical capabilities are confirmed |

## Provider options

Free access can support experiments. It does not by itself establish permission for automated collection, retention, redistribution or customer-facing use. Confirm applicable terms for each intended use before enabling a provider. Keep costs, quotas, geography, retention rights and redistribution rights in the provider decision record.

| Candidate | Useful capability | Limitations |
| --- | --- | --- |
| Dukascopy | Free historical export includes tick-by-tick data | Verify permitted automated access and reuse. The export is a historical candidate; live integration requires a separate capability and terms assessment. |
| OANDA v20 | Account-based live pricing stream and historical candles | The pricing stream provides at most four prices per second per instrument and does not include every price. Candles cannot recover missing ticks. Availability depends on division and account. |
| Twelve Data | Forex rates and WebSocket offering | Basic advertises limited trial WebSocket access and API quotas. Full streaming and commercial use have different plan requirements. Verify quote fields, event granularity and historical tick availability. |

Provider evaluation must establish the supported instruments, live transport, update frequency, timestamp precision, bid/ask semantics, historical resolution and depth, rate limits, reconnect behaviour, stable event identifiers and access terms. An adapter declares its capabilities and limitations. Unsupported operations return an explicit result.

Select one live provider and one historical source for the first integration. They may differ, but data from different sources cannot be assumed to fill each other's gaps. A secondary source is a separately labelled series unless equivalence is demonstrated.

### References

- [Dukascopy historical export](https://www.dukascopy.com/swiss/english/marketwatch/historical/)
- [Dukascopy terms of use](https://www.dukascopy.com/swiss/english/legal-pages/terms-of-use/)
- [OANDA pricing stream](https://developer.oanda.com/rest-live-v20/pricing-ep/)
- [OANDA API guide](https://help.oanda.com/us/en/faqs/api-user-guide.htm)
- [Twelve Data individual plans](https://twelvedata.com/pricing)
- [Twelve Data WebSocket capabilities](https://twelvedata.com/docs/websocket/websocket-getting-started)
- [Twelve Data business plans and redistribution](https://twelvedata.com/pricing-business)

## Local database choice

**QuestDB is the selected primary market data database.** The Ingestor owns the complete retained history of valid, deduplicated observations and serves it independently. Retain clean history indefinitely within available capacity and applicable data rights. Capacity exhaustion must trigger an explicit operational response. Acknowledgement by Tiffex does not permit deletion of clean history.

[ADR-0001 — Use QuestDB for market data storage](../decisions/0001-use-questdb-for-market-data-storage.md) records the decision, alternatives, tradeoffs and verification plan. The [ADR index](../decisions/README.md) tracks architectural decisions.

Use time-range queries for historical retrieval. The Ingestor owns identity policy, collection jobs, stream offsets and consumer acknowledgements. QuestDB's WAL-table deduplication requires the designated timestamp in the key. Preserve legitimate repeated quotes using reliable source identity where available.

Choose and verify a durability mode that meets the required power-loss guarantees. Do not acknowledge a durable write until the chosen storage mechanism has met that guarantee. Design checkpoint persistence and test crash recovery before enabling resumable delivery.

Measure ingestion and concurrent historical queries on the Pi 5 with 8 GB RAM. Monitor disk growth and plan for an external SSD and tested independent backups. Raw payloads and rejected records follow separate retention and licensing rules.

## Data model and provenance

A quote represents an observed update from one source for one instrument. Preserve the original source payload and its format/version, subject to licence and retention terms. Retain enough metadata to reproduce normalisation. Reject or quarantine malformed payloads with a reason and retain their raw evidence within the permitted policy.

| Field | Meaning |
| --- | --- |
| `schema_version` | Canonical schema version |
| `event_id` | Stable Ingestor-assigned identity for a committed event |
| `stream_id`, `offset` | Stable stream identity and increasing committed position |
| `provider_id`, `feed_id` | Source and specific feed or account price context where applicable |
| `instrument_id`, `source_symbol` | Canonical pair identifier and original provider symbol |
| `event_type` | Quote, trade, candle or another explicitly supported type |
| `source_time` | Provider timestamp with original precision, nullable if absent |
| `received_at` | UTC time of local receipt |
| `committed_at` | UTC time of durable commit |
| `bid`, `ask` | Decimal prices where provided, with defined scale |
| `source_event_id`, `source_sequence` | Provider identity or sequence when available |
| `origin` | Live or historical acquisition |
| `quality_flags` | Classification and reason codes |
| `raw_reference` | Reference to the retained source payload |

Represent prices as exact decimals or scaled integers with explicit scale. Do not silently round provider values. Define timestamp units and precision explicitly in the wire schema. Null means unavailable. Do not invent a missing side or treat quote updates as executed trades. Preserve partial updates as such unless the adapter can reliably reconstruct a quote and mark the derivation.

### Identity and duplicates

Use a provider event ID or sequence only within its documented scope, including session resets. Otherwise assign an ID on durable capture. Re-delivery of the same committed event retains its ID and offset. A timestamp and price combination is insufficient to prove two observations are duplicates. Preserve repeated observations unless the provider's semantics establish duplication. Where identity is unavailable, exact deduplication of independently acquired observations cannot be guaranteed. Record ambiguous overlaps for review.

For historical files, retain source file identity, record position and import identity so retrying the same import is idempotent. Overlapping live and historical records may remain ambiguous. Flag potential overlap rather than silently merging it. Deduplication across providers is out of scope.

### Validation

Classify records as valid, suspect or rejected. Check parseability, instrument mapping, finite positive prices, supported precision, missing fields, crossed quotes and timestamp anomalies. Treat unusual market conditions as suspect where appropriate. Quarantine rejected records and count reasons. By default publish valid quotes and explicitly flagged suspect quotes on a distinguishable stream or with flags; exclude rejected records from normal delivery. Expose classification counts and review tools.

## Acquisition and durability

1. Receive a provider message and record local receipt time.
2. Capture the source payload and provenance, then normalise and classify it.
3. Commit the capture and any eligible canonical event to the local buffer.
4. Make committed events available to delivery and replay.
5. Track acknowledgements and reclaim only temporary data eligible under retention rules.

An event is durable only after the local transaction commits. A crash before commit can lose data unless the provider can replay it. Never claim upstream losslessness without a verified provider replay mechanism. Use bounded in-memory queues and bounded batches. If pressure rises, slow controllable historical work first. If a live provider cannot be slowed, report the incident, stop or reconnect according to adapter capabilities, and record a potential gap. Do not silently drop records.

At disk limits, pause acquisition where possible and alert. Reserve operational headroom for database maintenance. Retain all clean, deduplicated observations indefinitely, subject to data rights and available capacity. Delivery acknowledgements advance consumer progress and never authorise deletion of clean history. Temporary buffers must cover the outage window. Raw and rejected data have separate retention policies. Disk exhaustion can interrupt capture.

## WebSocket delivery

Use one versioned application protocol for live subscriptions and historical replay. WebSocket provides transport framing. Durability, acknowledgements and resumption are application responsibilities.

### Session and messages

A consumer opens a connection, negotiates a supported protocol version and subscribes to named streams. A stream is scoped by provider, feed, instrument and event type. Offsets increase in durable commit order within a stream. Stream identity and offsets survive restarts. Historical arrivals may have older source times than earlier offsets.

| Message | Purpose |
| --- | --- |
| `hello` / `welcome` | Negotiate version and announce capabilities |
| `subscribe` | Request streams and a resume position per stream |
| `events` | Deliver ordered batches with stream ID, offsets and event IDs |
| `ack` | Confirm the highest contiguous durably processed offset per stream |
| `history_request` | Request a source-time range and optional page cursor |
| `history_batch` / `history_end` | Return a bounded snapshot of matching retained events and completion status |
| `collect_request` / `collect_status` | Request historical collection and report job progress |
| `heartbeat` | Indicate connection liveness and report stream progress |
| `error` | Report unsupported versions, expired cursors, invalid acknowledgements or other failures |

Use a stable consumer ID with independent checkpoints. Persist acknowledgements only for offsets delivered to that consumer, advancing monotonically without skipping unacknowledged positions. On reconnect, replay after the last persisted acknowledgement. If an acknowledgement was lost, duplicate delivery is expected. The consumer should commit event IDs and its own checkpoint atomically where possible.

Bound in-flight batches and bytes per consumer. Slow consumers must not block acquisition or other consumers. Pause their delivery when the window is full and disconnect after a configured timeout. Resume from the checkpoint while data remains available. If the requested position has expired, return an explicit gap and earliest available position.

### Initial wire conventions

Use UTF-8 JSON messages with a `type` and `protocol_version` field. Encode offsets and exact decimal prices as strings to avoid precision loss in clients. Encode UTC timestamps as RFC 3339 strings with the available fractional precision. Retain original timestamp representation in the raw payload. Acknowledgements refer to a stream and a contiguous offset.

Example acknowledgement

```json
{
  "type": "ack",
  "protocol_version": 1,
  "consumer_id": "core",
  "stream_id": "example-feed:EURUSD:quote",
  "offset": "1042"
}
```

The example stream ID is illustrative. The service publishes stable stream IDs and their provider, feed, instrument and type metadata. Define full message schemas, maximum sizes and error codes before implementing interoperable clients. A fresh subscription must explicitly choose the earliest retained position, the current end, or a specific offset.

### Historical reads and live handoff

A history request specifies streams and a half-open UTC source-time interval `[from, to)`. Return a snapshot bounded by a captured high-water offset per stream, using stable pagination ordered by source time and offset. Exclude records with missing source time from time-range queries and expose that limitation. Report retention gaps and incomplete coverage explicitly.

For history followed by live data, capture the high-water offsets, replay the snapshot, then deliver live events above those offsets. Late arrivals can fall within the earlier time range and still arrive after the snapshot. Consumers must use event IDs and offsets to handle them. Prevent snapshot expiry during an active replay within a bounded lease, or fail explicitly and allow restart.

Start with a readable versioned JSON representation for interoperability. Stream large historical requests in bounded batches with cursors and cancellation. The statistical service can consume these batches directly over the connection. Benchmark binary encoding and batching if JSON misses throughput or latency targets. A file export is optional and outside the initial interface. Set batch and frame limits and flush on a short configurable timer. No latency or throughput guarantee is established until measured.

## Backfill and gap recovery

Tiffex can request collection for an instrument and historical interval. The Ingestor returns a job ID and exposes queued, running, completed, partial and failed states. Repeated requests with the same request ID return the existing job. The Ingestor schedules and executes jobs independently, including when Tiffex disconnects. Live collection subscriptions can also be requested explicitly.

Maintain a ledger of requested intervals, source, capability, progress, attempts and outcome. Track known disconnects, provider sequence gaps when available, and intervals with uncertain coverage. A quiet market alone does not prove a gap. Respect provider trading calendars and rate limits.

Backfill is resumable and lower priority than live capture. Retry transient failures with bounded delay and jitter. Persist completed chunks and import identities. Mark intervals complete only to the extent supported by provider evidence. If the source offers candles only, record the tick gap as unrecoverable from that source. Never synthesise ticks from candles.

Live and backfill events retain their origin and provenance. Reconciliation may identify overlap or corrections, but must preserve source history and avoid replacing observations silently.

## Operations

Expose provider connection state, last received tick per stream, last durable commit, last successful delivery and acknowledgement, backlog events/bytes/age, disk headroom, reconnects, rejected and suspect counts, gap status, and latency distributions. Distinguish an idle market from a disconnected feed.

Use UTC wall time for timestamps and a monotonic clock for elapsed durations. Require host clock synchronisation and monitor clock offset. Establish an acceptable offset during deployment testing; flag degraded timing when exceeded. Preserve source timestamps even when local clock quality is poor.

On shutdown, stop accepting new acquisition work, drain bounded queues within a deadline, commit completed work and persist checkpoints. Report incomplete work and potential gaps. On restart, recover the local database, resume delivery and backfill, reconnect providers and assess uncovered intervals.

## Capacity planning

Estimate the minimum buffer from sustained events per second × outage seconds × measured bytes per event. Include raw payloads, indexes, WAL growth and maintenance headroom. Calculate permanent history growth separately from the outage buffer. For example, 1,000 events/s at 500 stored bytes/event for 24 hours is about 43.2 GB before overhead. Measure real storage amplification and peak rates before allocating disk.

Size permanent storage from the expected observation rate and planned lifetime as well as the outage buffer. For example, 100 instruments averaging 10 events/s each at 200 stored bytes/event produce about 17.3 GB/day before indexes, raw payloads and maintenance overhead. These figures are illustrative. Measure actual rates and compression.

Choose the outage window and replay retention independently. Measure catch-up throughput while live acquisition continues. Delivery must exceed the ongoing arrival rate to reduce a backlog.

## Verification and acceptance

Before production use, record target hardware, instrument count, expected sustained and peak rates, payload size, outage window, retention and latency targets. These values are deployment decisions and remain open.

- Replay representative and burst workloads while measuring throughput, receive-to-commit and commit-to-delivery latency percentiles, memory, CPU and disk growth.
- Test crash recovery around commits and acknowledgements, duplicate delivery, restart and consistent backup restoration.
- Test a disconnected or slow consumer, full disk, interrupted provider sessions, clock drift and bounded queues.
- Verify exact price and timestamp handling, malformed messages, repeated quotes, provider sequence resets and overlapping imports.
- Verify history pagination and live handoff under late arrivals, expired offsets and retention boundaries.
- Confirm provider terms and capabilities for the intended deployment before enabling external feeds.

## Open decisions

| Decision | Next evidence needed |
| --- | --- |
| Live and historical provider | Rights review, regional availability and sample data evaluation |
| Instruments and performance | Initial pair list, observed rates and target hardware benchmark |
| Quote semantics | Provider samples, timestamp precision and partial-update behaviour |
| Identity | Provider ID and sequence guarantees; historical import overlap tests |
| Storage implementation | Verify QuestDB durability, identity, checkpoints and performance on the Pi 5 |
| Delivery | Consumer integration test, batching and latency measurements |
| Capacity and recovery | Disk budget, growth forecast, backup destination, gap policy and recovery tests |
| Clock tolerance | Host synchronisation measurements and timestamp accuracy needs |

V1.0 establishes the design baseline. QuestDB is selected. Provider approval, measured performance limits and production readiness remain subject to the evidence above.
