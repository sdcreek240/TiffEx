# Data Architecture

**Version:** 0.1  
**Status:** Initial requirements and direction; Ingestor storage accepted

## 1. Market-data objective

Tiffex's initial acquisition objective is raw tick-level forex data. Tick data is the primary collected observation. Candles and other derived timeframes are generated from ticks or sourced separately only where explicitly documented.

Do not discard tick-level observations merely because the initial user interface displays OHLC candles.

## 2. Source provenance

Every persisted market observation must retain enough provenance to identify its origin and interpretation. The canonical model is not final, but should account for:

- Instrument identifier.
- Provider/source identifier.
- Provider event timestamp, where supplied.
- Local receive timestamp.
- Bid and ask values, where supplied.
- Source sequence or event identifier, where supplied.
- Data format/schema version.
- Relevant provider/session metadata.

The original provider payload should be preserved where practical and legally permitted. If raw payload retention is not possible, document the transformation and retained source fields.

## 3. Time and numeric correctness

- Use UTC for internal timestamps.
- Preserve provider timestamps separately from local receive timestamps.
- Do not use binary floating-point as the authoritative representation for financial prices.
- Define price precision and numeric representation based on instrument/provider specifications.
- Document handling of out-of-order, duplicated, delayed, and missing observations.
- Distinguish bid, ask, midpoint, and any derived price.

## 4. Ingestion reliability

The Ingestor must support durable local buffering, acknowledgement-based delivery, retry, and recovery after process or host restarts. The exact buffer technology and delivery protocol are deferred.

Collection and delivery are separate concerns. A successful collection must not be treated as failed merely because the destination is temporarily unavailable.

Delivery must be designed for at-least-once retry behaviour with idempotent persistence or equivalent duplicate protection. Do not claim exactly-once delivery across independent systems without a precise mechanism and proof.

## 5. Storage direction

QuestDB is the accepted primary market-data store for the Market Data Ingestor. See [ADR-0001](../decisions/0001-use-questdb-for-market-data-storage.md). The Ingestor owns clean, deduplicated historical observations and serves them independently of the Core API. Preserve provider identity and flag ambiguous overlaps where source identity is insufficient.

Retain clean history subject to data rights and capacity. Measure storage growth, recovery and concurrent ingestion and reads on the target Pi. Database schemas, delivery checkpoint persistence and other services' storage choices remain to be designed.

## 6. Derived data

OHLC candles, indicators, aggregates, and features are derived datasets. Their generation rules must specify timeframe boundaries, timezone, missing-data policy, bid/ask or midpoint basis, and treatment of incomplete candles.

Derived data must not silently replace or be confused with source ticks.
