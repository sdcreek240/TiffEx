# Deployment Architecture

**Version:** 0.1  
**Status:** Ingestor target confirmed; wider topology deferred

## Deployment objectives

The primary components must be independently buildable, configurable, observable, and deployable.

The Market Data Ingestor must support deployment on the same host as the platform or on a remote machine. Remote operation must account for intermittent connectivity, secure credentials, durable local buffering, clock synchronisation, and software updates.

The Trading Engine must be capable of continuing critical operational functions when the Trading Console is unavailable.

## Initial direction

Containerisation is a proposed packaging and local-development approach. Docker Compose is a candidate for initial multi-component development environments.

Do not assume that every target environment, especially low-power edge hardware or MT5 runtimes, should run every component in a container. Validate platform constraints first.

The Ingestor may also run on a development workstation or dedicated host. It must operate independently of the Core API. Measure the complete deployment on the Pi and plan independent backups of permanent history.

## Deferred

- Cloud/on-premises hosting choice.
- Ingestor operating system and exact deployment procedure. The target hardware is Raspberry Pi 5 with 8 GB RAM; an external SSD is planned for capacity expansion.
- Container versus native deployment per component.
- Network topology and remote access.
- High-availability design and failover.
- Backup and disaster recovery targets.
- CI/CD and release strategy.
- Monitoring/alerting stack.
