# Market Data Ingestor

**Identifier:** `market-data-ingestor`  
**Version:** 0.1  
**Status:** Initial service design

## Mission

Acquire raw tick-level forex market data from external providers, preserve its provenance, validate and normalise it, buffer it durably, and deliver it to Tiffex.

## Deployment independence

The Ingestor must not require co-location with the Core API or database. It should be deployable on a development workstation, dedicated host, or supported low-power device, subject to measured performance and provider compatibility.

## Logical responsibilities

1. Provider connectivity and session lifecycle.
2. Tick reception and source payload capture.
3. Canonical representation and normalisation.
4. Validation and data-quality classification.
5. Durable local buffering.
6. Delivery, acknowledgement, retry, and checkpointing.
7. Historical backfill and gap-recovery coordination.
8. Health metrics and operational status.

These are logical modules, not a requirement for separate processes.

## Design direction

- Use provider adapters to isolate provider-specific protocols and schemas.
- Keep acquisition separate from delivery.
- Preserve source timestamps and local receive timestamps.
- Make downstream writes idempotent.
- Use bounded memory and explicit backpressure.
- Avoid unbounded queues and silent data dropping.
- Expose last received tick, last successful delivery, backlog size, provider connection state, and data-quality counters.
- Define clock synchronisation requirements for the host.
- Make shutdown and restart recoverable.

## Language direction

C++ is the preferred candidate for the Ingestor because the service is expected to handle continuous data acquisition and potentially high event rates. The final language, standard, libraries, and implementation model remain subject to provider SDK compatibility, target hardware, and benchmark results.

## Not in scope

The Ingestor does not generate trading signals, decide whether to trade, submit broker orders, or own user accounts.

## Open questions

- Provider(s), API/streaming protocol, licensing and redistribution rights.
- Instruments and expected tick rates.
- Whether providers expose trades, quotes, bid/ask updates, or aggregated ticks.
- Tick identity and deduplication semantics.
- Local durable queue/storage format.
- Delivery protocol and acknowledgement model.
- Historical backfill and gap detection.
