
function confirmEnding(str, target) {
  // Extract the ending of 'str' with the same length as 'target'
  return str.slice(str.length - target.length) === target;
}

// ✅ Examples:
console.log(confirmEnding("Bastian", "n"));      // true
console.log(confirmEnding("OpenAI rocks", "cks")); // true
console.log(confirmEnding("Hello world", "World")); // false (case-sensitive)
console.log(confirmEnding("JavaScript", "Script")); // true



