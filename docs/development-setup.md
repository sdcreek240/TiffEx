# Development Setup

## Prerequisites

Install Git, Node.js 22.13 or newer, pnpm 11.20.0, Docker Engine or Docker Desktop, and Docker Compose with Watch support. Check Docker with:

~~~sh
docker version
docker compose version
~~~

CMake, a C++ compiler and vcpkg are installed in the Ingestor build image. They are not required on the host for the container workflow.

## First run

From the repository root:

~~~sh
pnpm run setup
~~~

Setup installs the pnpm workspace, activates local Git hooks outside CI and builds the Ingestor image. It also pulls the QuestDB image. The first build needs internet access and may take several minutes.

Use `pnpm run setup` because `pnpm setup` is a pnpm command.

## Daily development

~~~sh
pnpm run dev
~~~

Compose starts the Ingestor and QuestDB, follows the Ingestor logs and watches the configured source paths. Changes trigger an image rebuild and Ingestor restart. QuestDB keeps its named volume.

The starter does not yet collect ticks, write to QuestDB or serve WebSocket data.

~~~sh
pnpm run build
pnpm run test
pnpm run check:text
~~~

Build and test run through Docker. The text check runs locally with Node.js and Git. See [Running Tiffex with containers](containers.md) for logs, cleanup and troubleshooting.

## Repository checks

Local hooks check staged text and commit messages after hook activation. The formatting workflow checks tracked project text on pull requests and pushes to `main`. Container build automation in CI remains a future step.

When adding the hook files on Windows, record their executable bits after staging them:

~~~sh
git update-index --chmod=+x .githooks/pre-commit .githooks/commit-msg
~~~

## Troubleshooting

- If Docker cannot connect, start the Docker engine.
- If a build fails, inspect the first failing build step and check internet access and free disk space.
- If hook activation reports an existing hooks path, review the local Git configuration before changing it.
- If an old `.tools/vcpkg` directory remains from native setup, check whether Git tracks it before moving it aside. Container builds use their own vcpkg copy.
