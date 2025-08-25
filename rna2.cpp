#include <iostream>
#include <string>
#include <vector>

// Function to create a 2D model of RNA secondary structure
void create2DModel(const std::string& sequence, const std::string& dotBracket) {
    int length = sequence.length();
    std::vector<std::string> grid(length, std::string(length, '.'));

    for (int i = 0; i < length; ++i) {
        grid[i][i] = sequence[i];  // Place nucleotide in the diagonal
    }

    for (int i = 0; i < length; ++i) {
        if (dotBracket[i] == '(') {
            // Find the matching closing bracket
            int j = i + 1;
            while (j < length && dotBracket[j] != ')') ++j;
            if (j < length) {
                // Draw bond between i and j
                grid[i][j] = grid[j][i] = '|';
            }
        }
    }

    // Output the 2D model
    for (int i = 0; i < length; ++i) {
        std::cout << grid[i] << std::endl;
    }
}

int main() {
    std::string sequence = "ACGGAAAAUACG";
    std::string dotBracket = "((((....))))";

    create2DModel(sequence, dotBracket);

    return 0;
}