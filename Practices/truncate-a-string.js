
function truncateString(str, num) {
  if (str.length > num) {
    return str.slice(0, num) + "...";
  } else {
    return str;
  }
}

// ✅ Examples:
console.log(truncateString("Hello World", 5)); // "Hello..."
console.log(truncateString("JavaScript", 10)); // "JavaScript"
console.log(truncateString("FreeCodeCamp", 4)); // "Free..."



