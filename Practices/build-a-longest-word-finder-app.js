
// Create a function that takes a sentence as input
function findLongestWordLength(sentence) {
  // Step 1: Split the sentence into an array of words using space as the separator
  let words = sentence.split(" ");

  // Step 2: Create a variable to keep track of the longest word length found so far
  let longest = 0;

  // Step 3: Loop through each word in the array
  for (let i = 0; i < words.length; i++) {
    // Step 4: Check the length of the current word
    let wordLength = words[i].length;

    // Step 5: If this word is longer than the previous longest, update it
    if (wordLength > longest) {
      longest = wordLength;
    }
  }

  // Step 6: After checking all words, return the longest length found
  return longest;
}

// Example test:
console.log(findLongestWordLength("The quick brown fox jumped over the lazy dog"));
// Output → 6



