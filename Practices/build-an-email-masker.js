
// 1. Create the function
function maskEmail(email) {
  // Split email into username and domain
  const [user, domain] = email.split("@");

  // If username length is 2 or less, just return as is
  if (user.length <= 2) {
    return user + "@" + domain;
  }

  // Mask everything except first and last character
  const maskedUser =
    user[0] + "*".repeat(user.length - 2) + user[user.length - 1];

  return maskedUser + "@" + domain;
}

// 2. Declare a variable to test
let email = "apple.pie@example.com";

// 3. Call the function and log result
console.log(maskEmail(email));

// ✅ Tests
console.log(maskEmail("apple.pie@example.com"));    // a*******e@example.com
console.log(maskEmail("freecodecamp@example.com")); // f**********p@example.com
console.log(maskEmail("info@test.dev"));            // i**o@test.dev
console.log(maskEmail("user@domain.org"));          // u**r@domain.org



