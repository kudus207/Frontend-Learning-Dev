
// 1️⃣ Declare a variable num and assign it a number between 1 and 20
let num = 5;

// 2️⃣ Create a function named factorialCalculator that takes a number as an argument
function factorialCalculator(number) {
    // 3️⃣ Declare a result variable and assign it the value of 1
    let result = 1;

    // 4️⃣ Use a loop to multiply result by each number from 1 to 'number'
    for (let i = 1; i <= number; i++) {
        result *= i;
    }

    // Return the final factorial value
    return result;
}

// 5️⃣ Call the factorialCalculator function with num as the argument
let factorial = factorialCalculator(num);

// 6️⃣ Store the message in resultMsg
let resultMsg = `Factorial of ${num} is ${factorial}`;

// 7️⃣ Output the result to the console
console.log(resultMsg);



