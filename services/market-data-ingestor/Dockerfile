FROM debian:bookworm AS build

RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates cmake curl g++ git make pkg-config python3 tar unzip zip \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /src
COPY services/market-data-ingestor/vcpkg.json services/market-data-ingestor/vcpkg.json

# Use the same vcpkg revision as the service manifest.
RUN git clone https://github.com/microsoft/vcpkg.git /opt/vcpkg \
    && git -C /opt/vcpkg checkout --detach "$(python3 -c 'import json; print(json.load(open("services/market-data-ingestor/vcpkg.json"))["builtin-baseline"])')" \
    && /opt/vcpkg/bootstrap-vcpkg.sh

COPY services/market-data-ingestor/CMakeLists.txt services/market-data-ingestor/CMakeLists.txt
COPY services/market-data-ingestor/src/ services/market-data-ingestor/src/

RUN cmake -S services/market-data-ingestor -B /build \
    -DCMAKE_BUILD_TYPE=Release \
    -DCMAKE_TOOLCHAIN_FILE=/opt/vcpkg/scripts/buildsystems/vcpkg.cmake \
    && cmake --build /build --parallel 2 \
    && ctest --test-dir /build --output-on-failure

FROM debian:bookworm-slim AS runtime
RUN apt-get update && apt-get install -y --no-install-recommends \
    ca-certificates libstdc++6 \
    && rm -rf /var/lib/apt/lists/*
COPY --from=build /build/market-data-ingestor /usr/local/bin/market-data-ingestor
ENTRYPOINT ["/usr/local/bin/market-data-ingestor"]
CMD ["--serve"]
