# Running Tiffex with containers

## Requirements

Install Docker Engine or Docker Desktop with Docker Compose available. Check with:

~~~sh
docker version
docker compose version
~~~

Run commands from the repository root. The first build needs internet access and downloads build dependencies. A host C++ compiler, CMake and vcpkg are not required for the container workflow. Node.js and pnpm are only needed for the optional pnpm commands.

## Start and view logs

~~~sh
docker compose up --build
~~~

Compose builds and tests the Ingestor image, pulls QuestDB if needed and starts both containers. Logs appear in the terminal. The Ingestor is currently a starter and does not collect ticks or write to QuestDB.

Alternatively, with pnpm installed, run `pnpm run containers:up`.

Press Ctrl+C to stop the attached session. Run `docker compose ps -a` to inspect the containers.

## Start with an empty instance

For a new clone, the first startup above creates a new QuestDB volume. To start an isolated instance alongside an existing one, choose a project name that has never been used:

~~~sh
docker compose -p tiffex-fresh up --build
~~~

A previously used project name reuses its volume. This command leaves existing data intact. Use the same `-p tiffex-fresh` option for subsequent commands targeting that instance.

## Stop and restart

~~~sh
docker compose down
docker compose up --build
~~~

Down removes the project containers and network and preserves the named QuestDB volume. Restarting with the same project name uses that data. The pnpm equivalent for stopping is `pnpm run containers:down`.

To follow logs from another terminal:

~~~sh
docker compose logs -f
~~~

The pnpm equivalent is `pnpm run containers:logs`.

## What runs

- `compose.yaml` defines the Ingestor and QuestDB containers and the persistent volume.
- The Ingestor Dockerfile builds and tests the C++ executable using the vcpkg baseline in its manifest, then copies it to the runtime image.
- QuestDB stores its files in the named volume at `/var/lib/questdb`.
- The starter prints a message every 30 seconds and handles normal stop signals. It has no provider, database connection or WebSocket endpoint yet.

The initial stack publishes no host ports. Add the required interfaces when the application contracts are ready. Containers in this Compose project can address QuestDB by the service name `questdb`.

## Raspberry Pi 5

Use a 64-bit OS and Docker with Compose. QuestDB 10.3.0 publishes an ARM64 image. Build the Ingestor on the Pi to produce a native image. The first build can be slow and needs free disk space. Verify the build, startup and resource usage on the Pi before collecting data.

A named volume uses Docker's storage location by default. Before collecting data on an external SSD, plan its mount and persistent storage location, then verify backup and restore. Moving an existing database requires a separate migration.

## Troubleshooting

- If Docker cannot connect, check that the Docker engine is running.
- If the build fails, read the first failing build step. Check internet access, free disk space and the reported error.
- If a container exits, run `docker compose ps -a` and `docker compose logs`.
- If the C++ project gains headers, source directories or shared libraries, update the Dockerfile copies and runtime dependencies as needed.
