# Development Workflow

**Status:** Initial working convention

## Branches and changes

Use `main` for the integrated project baseline. Develop focused changes on branches named `feature/<topic>`, `fix/<topic>`, `docs/<topic>`, `test/<topic>` or `refactor/<topic>`. Use lowercase kebab-case for the topic, for example `feature/market-data-ingestor`.

Describe each change in a pull request with its purpose, validation performed and known limitations. Keep unrelated work separate where practical.

## Commit messages

Use Conventional Commits in the form `type(scope): description`. The scope is optional. Use a concise imperative description.

Examples

- `feat(ingestor): normalise quote prices`
- `fix(ingestor): preserve source timestamp precision`
- `docs: clarify historical ownership`

Supported types are `feat`, `fix`, `docs`, `test`, `refactor`, `build`, `ci`, `chore`, `perf` and `style`. The local commit-message check accepts an optional `!` before the colon for breaking changes.

## Local checks

The repository includes a commit-message check and a staged-file formatting check. See the repository setup guide for activation. Local checks can be skipped or bypassed and do not establish repository-wide enforcement. Automated build and test checks will be designed when application code exists.
