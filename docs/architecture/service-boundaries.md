# Service Boundaries

**Version:** 0.1  
**Status:** Initial architecture baseline

| Component | Owns | Must not become responsible for |
|---|---|---|
| Market Data Ingestor | Provider sessions, acquisition, source preservation, validation, normalisation, permanent clean market history, delivery retries, collection health | User accounts, frontend concerns, trading decisions, broker order execution |
| Trading Console | Presentation, navigation, user interaction, client-side view state | Authoritative business rules, direct database access, strategy execution |
| Core API | Application identity, authorisation, accounts, configuration, application APIs, controlled ingestion interface | High-frequency strategy evaluation, model training, broker execution loops |
| Trading Engine | Strategy runtime, risk checks, portfolio/order state, broker adapters, execution and reconciliation | Frontend presentation, general user-interface state, market-data provider acquisition |

## Boundary rules

1. Each component has one documented primary responsibility.
2. Cross-component communication uses explicit contracts, not shared internal implementation details.
3. A component must not require another component's private database tables or internal code.
4. Shared schemas are versioned contracts, not permission to share arbitrary internal models.
5. A service may contain multiple modules. Do not extract a module into a separate deployable service without a concrete operational or scaling reason.
6. The system must define which component is authoritative for each category of data before implementation.

## Ownership questions still open

- Market-data ownership is assigned to the Ingestor. Other services consume its versioned interface; they do not write its private tables.
- Whether the Trading Engine maintains a local market-data store/cache for low-latency consumption.
- The authoritative owner and persistence location for broker order and position state.
- Whether account records in the Core API map one-to-one to broker accounts or support multiple broker accounts.
