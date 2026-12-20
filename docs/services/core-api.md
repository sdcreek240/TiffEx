# Core API

**Identifier:** `core-api`  
**Version:** 0.1  
**Status:** Initial service design

## Mission

Provide the application's central API and application-level backend capabilities without becoming the market-data acquisition runtime or trading execution runtime.

## Responsibilities

- User identity, authentication, and authorisation.
- User and application account management.
- Application configuration and administrative operations.
- Controlled service registration/identity and ingestion interfaces.
- Market-data query interfaces for authorised clients.
- Explicit integration interfaces with the Trading Engine.
- Application audit and operational records.

## Design constraints

- Do not execute strategies or broker orders in Core API request handlers.
- Do not run model training or heavy analytical jobs in latency-sensitive API paths.
- Keep service credentials and user credentials distinct.
- Validate and authorise ingestion requests.
- Define data ownership before allowing Core API to write or mutate a data category.
- The Trading Engine must not need the Core API to remain available for every step of an active execution lifecycle.

## Technology direction

NestJS and TypeScript are proposed. Database access technology, authentication provider, API protocol details, and deployment topology remain open.
