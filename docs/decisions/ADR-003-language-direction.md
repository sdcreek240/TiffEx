# ADR-003: C++ Preference for Performance-Sensitive Components

- **Status:** Proposed
- **Date:** 2026-12-17
- **Decision scope:** Language selection direction

## Context

The project owner wants to prioritise C++ for high-priority, processing-intensive, and performance-sensitive components, while also gaining practical C++ experience. Python has a strong ecosystem for quantitative research and machine learning but is not the preferred default for performance-critical runtime paths.

## Proposed decision

Treat C++ as the preferred candidate for performance-sensitive components, including market-data acquisition/processing and latency-sensitive trading execution where appropriate.

Do not mandate C++ for all components. Python remains an option for research, experimentation, model training, and integration with ML ecosystems where it provides a material advantage.

## Alternatives considered

- Python-first implementation across all services.
- C++ across all services.
- Language selection per service/module based on workload, ecosystem, deployment constraints, and measured performance.

## Consequences

- C++ toolchain, standard, libraries, testing, packaging, and cross-platform support must be selected.
- Inter-process boundaries may be preferable to embedding runtimes.
- Benchmark representative workloads before committing to low-level optimisation.
- Custom first-principles implementations must be justified against mature libraries, security, correctness, and maintenance costs.

## Status note

This ADR is proposed, not accepted. Final language decisions belong in service-specific ADRs after requirements and compatibility research.
