# Tiffex Repository Setup

This package contains the updated `docs/` folder and optional local formatting and commit-message checks. Review the files before copying them into your repository.

## 1. Copy the files

Extract the ZIP. Copy `docs/`, `.editorconfig` and `.githooks/` into the root of your local Tiffex repository. Review the documentation changes before committing.

## 2. Activate local checks

From the repository root, run

```bash
git config core.hooksPath .githooks
```

The hooks require Python 3. On Linux or macOS, ensure the hook files are executable

## 3. Try the conventions

Use a focused branch such as `feature/market-data-ingestor`. Stage your changes and use a message such as `docs: align architecture decisions`.

The pre-commit hook checks staged text files for UTF-8, LF line endings and a final newline. It checks trailing whitespace outside Markdown. The commit-msg hook checks the message format described in the [workflow](docs/standards/development-workflow.md).

If a check fails, fix the reported issue, stage the changes and retry. Local hooks can be bypassed and do not enforce rules for other clones.

## 4. Next steps

Build and test automation remains deferred until application code and the toolchain exist. Branch protection configuration is outside this guide. Review the [definition of done](docs/standards/definition-of-done.md) for change readiness.
