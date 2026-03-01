
// 1️⃣ Create a function named mutation that takes an array as its argument
function mutation(arr) {
    // 2️⃣ Convert both strings to lowercase so the check is case-insensitive
    let firstStr = arr[0].toLowerCase();
    let secondStr = arr[1].toLowerCase();

    // 3️⃣ Loop through each letter in the second string
    for (let i = 0; i < secondStr.length; i++) {
        // 4️⃣ If the first string does NOT contain the current letter, return false
        if (firstStr.indexOf(secondStr[i]) === -1) {
            return false;
        }
    }

    // 5️⃣ If all letters are found, return true
    return true;
}

// ✅ Test examples:
console.log(mutation(["hello", "Hello"])); // true
console.log(mutation(["hello", "hey"]));   // false
console.log(mutation(["Alien", "line"]));  // true


