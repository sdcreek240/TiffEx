# Running Tiffex with containers

## Start development

From the repository root:

~~~sh
pnpm run dev
~~~

The development command builds the Ingestor image, starts the Ingestor and QuestDB, and follows the Ingestor logs. Compose Watch rebuilds and restarts the Ingestor when configured files change. The first build downloads the toolchain and vcpkg inside the build image.

QuestDB logs remain available separately:

~~~sh
pnpm run logs:questdb
pnpm run logs:ingestor
~~~

The equivalent direct commands are `docker compose logs -f questdb` and `docker compose logs -f market-data-ingestor`.

## Build and test

~~~sh
pnpm run build
pnpm run test
~~~

The build uses the Ingestor Dockerfile. The test command runs CTest in the Compose test service using the Dockerfile's build stage. The test service belongs to the `test` profile and does not start during normal development.

## Stop and restart

Press Ctrl+C to stop the attached development session. To remove the project containers and network:

~~~sh
pnpm run dev:stop
~~~

For a clean container restart:

~~~sh
pnpm run dev:clean
~~~

These commands preserve the named QuestDB volume. The next startup reuses it. A clean restart can reuse Docker build cache.

## Components

- `compose.yaml` defines the services, watch paths and QuestDB volume.
- The Ingestor Dockerfile builds and tests the C++ executable using CMake and the vcpkg baseline from the service manifest.
- The runtime image contains the executable and its runtime dependencies.
- QuestDB stores its files at `/var/lib/questdb` in the named volume.

The Ingestor is currently a starter process. Provider collection, database integration and WebSocket streaming remain to be implemented. The initial stack publishes no host ports.

## Raspberry Pi 5

Use a 64-bit operating system and Docker Compose. Build on the Pi to produce a native image. Verify startup, build time and resource use on the device before collecting data.

Docker stores named volumes in its configured storage location. Plan external SSD storage and test backup and restore before collecting valuable data. Moving an existing database requires a separate migration.

## Troubleshooting

- Check status with `docker compose ps -a`.
- Inspect an individual service with `docker compose logs --tail 100 questdb` or replace `questdb` with `market-data-ingestor`.
- If Watch does not rebuild, check the configured paths in `compose.yaml` and confirm the source is included in the Docker build context.
- If a build fails, read the first failing build step and check available disk space and network access.
