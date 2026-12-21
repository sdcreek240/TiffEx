# ADR-0003 — Containerised Development and Deployment

**Status:** Accepted  
**Date:** 2026-12-21  
**Decision scope:** Tiffex service packaging and local orchestration

## Context

Tiffex is a monorepo of independently deployable services. The Market Data Ingestor is the first implemented service and uses CMake and vcpkg for C++ builds. Developers need a repeatable way to run it with QuestDB on a workstation and eventually on the Raspberry Pi 5.

## Decision

Package each implemented service in its own container image. Use a multi-stage Dockerfile to build and test the Ingestor, then copy the executable into a smaller runtime image. Use Docker Compose to start the Ingestor and a versioned QuestDB image together for local development.

Persist QuestDB data in a named volume. Keep pnpm as the repository command interface and CMake and vcpkg as the C++ build tools. Retain the native development workflow. Add other services to Compose as they are implemented.

The initial Ingestor container runs a starter process. Provider collection, database integration and the live data interface remain future work.

## Alternatives

| Option | Tradeoff |
| --- | --- |
| Native installation only | Simple local debugging, with more host setup and environment differences |
| One container for all services | One process entry point to manage, with coupled release and restart cycles |
| Separate images and Compose | Independent service packaging and a simple local startup, with image build and volume management overhead |
| Cluster orchestration | Useful when a deployment needs scheduling across hosts, with extra operational complexity |

## Consequences

- Image builds install the C++ toolchain and run the existing startup test. The runtime image omits the build toolchain.
- The first build downloads base images and vcpkg and may take time, especially on a Pi.
- QuestDB data survives container replacement. A volume is not a backup and needs a separate backup and restore plan before collecting valuable data.
- The QuestDB tag is fixed to a release. Base image tags and operating system packages can change, so builds are not byte-for-byte reproducible.
- The initial Compose file does not publish host ports or establish an application data connection. Add interfaces when their contracts are implemented.
- The Pi requires a supported 64-bit operating system and compatible images. Measure build time, memory and disk use on the device before deploying workloads.

## Verification

Build and start the stack using the instructions in [the container guide](../containers.md). Confirm the C++ startup test passes during the build, both containers are running and their logs are visible. Repeat on the Pi 5 and verify data survives a container restart.

## References

- [Docker multi-stage builds](https://docs.docker.com/build/building/multi-stage/)
- [QuestDB Docker deployment](https://questdb.com/docs/deployment/docker/)
- [QuestDB image tags](https://hub.docker.com/r/questdb/questdb/tags)
