const character = "!";
const count = 10;
const rows = [];
let inverted = false;

function padRow(rowNumber, rowCount) {
  return " ".repeat(rowCount - rowNumber) + character.repeat(2 * rowNumber - 1) + " ".repeat(rowCount - rowNumber);
}

/*function addTwoNumbers(num1, num2) {
  return num1 + num2;
}

const sum = addTwoNumbers(5, 10);
console.log(sum)*/

//UPSIDE PYRAMID
// TODO: use a different type of loop

for (let i = 1; i <= count; i++) {
  if (inverted) {
    rows.unshift(padRow(i, count));
  } else {
    rows.push(padRow(i, count));
  }
}

/*while (rows.length < count) {
  rows.push(padRow(rows.length + 1, count));
}*/

//DOWNSIDE PYRAMID
/*for (let i = count; i > 0; i--) {
  rows.push(padRow(i, count));
}*/

//const call = padRow();
//console.log(call);



let result = ""

for (const row of rows) {
  result = result + "\n" + row;
}

console.log(result);