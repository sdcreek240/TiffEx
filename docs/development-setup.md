# Development Setup

## Prerequisites

Install Git, Node.js 22.13 or newer, pnpm 11.20.0, CMake 3.21 or newer and a working C++20 compiler. On Windows use a Visual Studio C++ build environment. On Linux install a compiler and the usual vcpkg bootstrap prerequisites, including curl, zip, unzip and tar. On macOS install the command-line developer tools and required vcpkg prerequisites.

See the [vcpkg prerequisites](https://learn.microsoft.com/en-us/vcpkg/get_started/get-started) for your operating system. Network access is needed for the first vcpkg download and dependency builds. System tools are installed separately.

To install the pinned pnpm version with npm, run npm install --global pnpm@11.20.0 after installing Node.js.

## First run

From the repository root

    pnpm run setup

Setup installs the pnpm workspace dependencies and activates local formatting and commit-message hooks outside CI. It downloads the pinned vcpkg revision into .tools/vcpkg with full Git history, bootstraps it, then configures, builds and tests the Ingestor. The first download can be large. Setup can be rerun. It stops if an existing vcpkg checkout has a different revision or is shallow.

Use pnpm run setup because pnpm setup is a built-in pnpm command.

## Daily commands

    pnpm run dev
    pnpm run build
    pnpm run test
    pnpm run check:text

The starter executable prints its version and exits. Provider connections, QuestDB integration and live collection are not implemented yet. The smoke test checks the executable starts.

To work only on the Ingestor

    pnpm --filter @tiffex/market-data-ingestor run dev

## Troubleshooting

If CMake cannot find a compiler, install the platform toolchain and use its development shell. If vcpkg bootstrap fails, check the output and platform prerequisites. If a different hooks path is already configured, review it before changing it.

The setup does not install operating-system packages or deploy the service to the Pi. Run setup on each target to verify compatibility. A lightweight GitHub Actions workflow checks formatting on pull requests and pushes to main. Automated C++ builds and tests in CI remain a future step.

When adding the hook files to Git on Windows, record their executable bits with git update-index --chmod=+x .githooks/pre-commit .githooks/commit-msg after staging them.
