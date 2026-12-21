# ADR-0004 — Container-First Development

**Status:** Accepted  
**Date:** 2026-12-21  
**Decision scope:** Local development and build workflow

## Context

The original setup installed C++ tools and vcpkg on the developer host. The Ingestor now builds in a container, and the local vcpkg checkout duplicates that build environment. Developers need a consistent way to build, test and run the service on workstations and the Raspberry Pi 5.

## Decision

Use the container build as the default development workflow. Keep Git, Node.js, pnpm and Docker with Compose on the host. Install the C++ compiler, CMake and vcpkg inside the Ingestor build image.

Use pnpm scripts as the repository command interface. Use Compose Watch to rebuild and restart the Ingestor after source changes. Follow Ingestor logs during development and view QuestDB logs on request. Preserve the QuestDB volume across container restarts.

Retire the host vcpkg bootstrap and native CMake preset used by the original setup. This updates the native workflow direction in [ADR-0003](0003-containerised-development-and-deployment.md) and the tooling arrangement in [ADR-0002](0002-monorepo-development-tooling.md). Their other decisions remain in force.

## Alternatives

| Option | Tradeoff |
| --- | --- |
| Native tools on each host | Fast local incremental builds, with more host setup to maintain |
| Container-first builds | Consistent toolchain setup, with image build time and Docker storage overhead |
| Maintain both workflows | More flexibility, with two environments and sets of instructions to maintain |

## Consequences

- The host no longer needs CMake, a C++ compiler or vcpkg for the standard workflow.
- The vcpkg manifest remains the source of C++ dependency versions.
- Source changes rebuild the Ingestor image. Cached layers reduce repeated dependency setup.
- QuestDB data persists in its named volume. A volume is not a backup.
- Test the workflow on the Pi 5 before collecting market data.

## Verification

Run the setup, build, test and development commands in the [development guide](../development-setup.md). Save an Ingestor source change and confirm Compose rebuilds it. Confirm QuestDB logs can be viewed separately and its volume survives a restart.
