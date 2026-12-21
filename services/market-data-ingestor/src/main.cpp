#include <chrono>
#include <csignal>
#include <iostream>
#include <string_view>
#include <thread>

namespace {
volatile std::sig_atomic_t stop_requested = 0;

void request_stop(int)
{
    stop_requested = 1;
}

int serve()
{
    std::signal(SIGINT, request_stop);
    std::signal(SIGTERM, request_stop);

    std::cout << "Market Data Ingestor 0.1.0 starting" << std::endl
              << "Starter mode: provider collection and database integration are not implemented."
              << std::endl;

    int seconds = 0;
    while (!stop_requested) {
        std::this_thread::sleep_for(std::chrono::seconds(1));
        if (++seconds == 30 && !stop_requested) {
            std::cout << "Market Data Ingestor starter is running" << std::endl;
            seconds = 0;
        }
    }

    std::cout << "Market Data Ingestor stopping" << std::endl;
    return 0;
}
}
// Hallo
int main(int argc, char* argv[])
{
    constexpr std::string_view version = "0.1.0";

    if (argc == 2 && std::string_view{argv[1]} == "--version") {
        std::cout << "Market Data Ingestor " << version << '\n';
        return 0;
    }

    if (argc == 2 && std::string_view{argv[1]} == "--serve") {
        return serve();
    }

    if (argc != 1) {
        std::cerr << "Usage: market-data-ingestor [--version | --serve]\n";
        return 2;
    }

    std::cout << "Market Data Ingestor " << version << '\n'
              << "Starter executable. Provider collection is not implemented yet.\n";
    return 0;
}
