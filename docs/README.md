# Tiffex Documentation

This directory is the source of truth for Tiffex's documented architecture and engineering decisions.

## Structure

- `architecture/` — system boundaries, data architecture, communication, security, and deployment direction.
- `services/` — responsibilities and initial design constraints for each primary component.
- `standards/` — shared engineering, naming, testing, and observability standards.
- `decisions/` — Architecture Decision Records (ADRs).

## Current delivery scope

The current implementation focus is the Market Data Ingestor. Core API, Trading Console and Trading Engine remain planned components. Their documents describe intended responsibilities and open decisions. Implementation and technology choices for those components remain deferred unless explicitly accepted.

## Decision status

- **Accepted**: agreed and part of the current architecture baseline.
- **Proposed**: preferred direction, not yet a binding implementation decision.
- **Deferred**: intentionally left open pending requirements, research, or measurement.
- **Superseded**: replaced by a later decision.

Do not silently convert a proposed or deferred item into an accepted decision. Record material changes in an ADR and update affected documentation.

## Documentation rules

1. Keep service responsibilities and interfaces explicit.
2. Record the reasoning and alternatives for significant decisions.
3. Prefer precise requirements over premature implementation detail.
4. Date and version meaningful changes.
5. Keep diagrams consistent with written service boundaries.

See the [standards index](standards/README.md) and [ADR index](decisions/README.md).

See [Development Setup](development-setup.md) for the monorepo commands.

The formatting workflow checks tracked project text files on pull requests and pushes to main. C++ build automation remains deferred.
