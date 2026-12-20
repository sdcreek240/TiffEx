#include <iostream>
#include <string_view>

int main(int argc, char* argv[])
{
    constexpr std::string_view version = "0.1.0";

    if (argc == 2 && std::string_view{argv[1]} == "--version") {
        std::cout << "Market Data Ingestor " << version << '\n';
        return 0;
    }

    std::cout << "Market Data Ingestor " << version << '\n'
              << "Starter executable. Provider collection is not implemented yet.\n";
    return 0;
}
