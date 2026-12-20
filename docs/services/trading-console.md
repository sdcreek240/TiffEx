# Trading Console

**Identifier:** `trading-console`  
**Version:** 0.1  
**Status:** Initial service design

## Mission

Provide the user-facing interface for observing market data and operating the Tiffex platform.

## Initial scope

- Forex instrument overview.
- Latest available market observations.
- Historical price and OHLC visualisation derived from collected data.
- Instrument and timeframe selection.
- Ingestor status, data freshness, and platform health.

## Future scope

Administrative dashboards, accounts, portfolio and position views, strategy monitoring, model performance, risk exposure, and trading controls.

## Design constraints

- The Console is a presentation and interaction layer.
- It must not connect directly to databases.
- It must not own authoritative business rules or trading decisions.
- Historical queries and live updates must be treated as distinct data access patterns.
- Client state must not be treated as authoritative trading or account state.
- Live trading controls must communicate their state and outcome clearly.

## Technology direction

Next.js and TypeScript are proposed. Frontend state-management, charting, streaming, and component libraries are deferred until initial requirements are detailed.
