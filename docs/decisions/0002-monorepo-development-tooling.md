# ADR-0002 — Monorepo Development Tooling

**Status:** Accepted  
**Date:** 2026-12-20  
**Decision scope:** Tiffex repository and development tooling

## Context

Tiffex contains independently deployable components that share architecture documentation and engineering conventions. The Market Data Ingestor is the first implementation. C++ dependencies must support workstation development and the Raspberry Pi 5 target.

## Decision

Keep Tiffex in one Git monorepo. Use pnpm workspaces as the common development command interface. Use vcpkg manifest mode for C++ dependencies and CMake for configuration, builds and tests. Each implemented service owns its build configuration and dependencies. Services remain independently deployable.

The root setup script prepares the pinned vcpkg revision and configures, builds and tests the Ingestor. Other services join the workspace when implemented.

## Alternatives

| Option | Tradeoff |
| --- | --- |
| Separate repositories | Independent repository histories, with more coordination for cross-service changes |
| CMake and vcpkg without pnpm | Fewer tooling dependencies, with no common pnpm command interface |
| Conan for C++ dependencies | Flexible profiles and recipes, with additional configuration to evaluate |

## Consequences

- Developers need Node.js and pnpm alongside the C++ toolchain and CMake.
- pnpm coordinates commands and JavaScript packages. vcpkg owns C++ dependencies.
- A shared repository simplifies coordinated changes and documentation.
- Build and test commands must remain scoped to participating services.
- Deployment remains independent of the development command interface.

## Verification

Run the setup, build and test commands on a workstation and the Pi 5. Record platform-specific issues and validate each service as it joins the workspace.

## References

- https://pnpm.io/workspaces
- https://learn.microsoft.com/en-us/vcpkg/concepts/manifest-mode
- https://learn.microsoft.com/en-us/vcpkg/users/buildsystems/cmake-integration
- https://cmake.org/
