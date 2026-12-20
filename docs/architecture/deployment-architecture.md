# Deployment Architecture

**Version:** 0.1  
**Status:** Initial direction; topology deferred

## Deployment objectives

The primary components must be independently buildable, configurable, observable, and deployable.

The Market Data Ingestor must support deployment on the same host as the platform or on a remote machine. Remote operation must account for intermittent connectivity, secure credentials, durable local buffering, clock synchronisation, and software updates.

The Trading Engine must be capable of continuing critical operational functions when the Trading Console is unavailable.

## Initial direction

Containerisation is a proposed packaging and local-development approach. Docker Compose is a candidate for initial multi-component development environments.

Do not assume that every target environment, especially low-power edge hardware or MT5 runtimes, should run every component in a container. Validate platform constraints first.

## Deferred

- Cloud/on-premises hosting choice.
- Raspberry Pi model and supported operating system.
- Container versus native deployment per component.
- Network topology and remote access.
- High-availability design and failover.
- Backup and disaster recovery targets.
- CI/CD and release strategy.
- Monitoring/alerting stack.
