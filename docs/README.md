# Tiffex Documentation

This directory is the source of truth for Tiffex's documented architecture and engineering decisions.

## Structure

- `architecture/` — system boundaries, data architecture, communication, security, and deployment direction.
- `services/` — responsibilities and initial design constraints for each primary component.
- `standards/` — shared engineering, naming, testing, and observability standards.
- `decisions/` — Architecture Decision Records (ADRs).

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
