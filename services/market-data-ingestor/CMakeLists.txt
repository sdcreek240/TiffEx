cmake_minimum_required(VERSION 3.21)
project(tiffex_market_data_ingestor VERSION 0.1.0 LANGUAGES CXX)

find_package(Threads REQUIRED)

add_executable(market-data-ingestor src/main.cpp)
target_link_libraries(market-data-ingestor PRIVATE Threads::Threads)
target_compile_features(market-data-ingestor PRIVATE cxx_std_20)
set_target_properties(market-data-ingestor PROPERTIES CXX_EXTENSIONS OFF)

add_custom_target(run-ingestor
    COMMAND $<TARGET_FILE:market-data-ingestor>
    DEPENDS market-data-ingestor
    USES_TERMINAL
)

enable_testing()
add_test(NAME ingestor-startup COMMAND market-data-ingestor --version)
set_tests_properties(ingestor-startup PROPERTIES
    PASS_REGULAR_EXPRESSION "Market Data Ingestor"
)
