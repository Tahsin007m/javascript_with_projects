/*
Shuffling an array means randomly reordering its elements, like shuffling a deck of cards. JavaScript has no built-in shuffle() method, so you write one yourself.
*/

// FISHER-YATES ALGORITHM

const array = [10, 20, 30, 40, 50, 60, 70];

function shuffle(array) {
    // Create a copy so the original array remains unchanged
    const result = [...array];

    // Start from the last index and move towards the beginning
    for (let i = result.length - 1; i > 0; i--) {

        // Generate a random index between 0 and i
        const j = Math.floor(Math.random() * (i + 1));

        // Swap the elements at indexes i and j
        [result[i], result[j]] = [result[j], result[i]];
    }

    // Return the shuffled array
    return result;
}

const result = shuffle(array);

console.log(`Original Array: ${array}`);
console.log(`Shuffled Array: ${result}`);


//Fisher-Yates produces an unbiased shuffle, assuming Math.random() provides sufficiently uniform random values.
