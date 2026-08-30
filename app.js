//q1
let cities = ["Karachi", "Lahore", "Islamabad", "Multan", "Peshawar"];

for (let i = 0; i < cities.length; i++) {
  console.log(cities[i]);
}

//2

let temperature = 32;
if (temperature >= 30) {
  console.log("It is hot");
} else {
  console.log("It is normal");
}

//3

let firstName = "Rafay";
let lastName = "shah";

console.log(firstName + lastName);

//q4

let price = 149.786;

console.log(price.toFixed(2));

//q5

let numbersList = [4, 7, 10, 15, 22, 33, 40];

for (let i = 0; i < numbersList.length; i++) {
  if (numbersList[i] % 2 === 0) {
    console.log(numbersList[i]);
  }
}

//6

let userAge = prompt("Enter your age:");
userAge = Number(userAge);

console.log(userAge);
console.log(typeof userAge);

//7
let name = "Aldin";

console.log(name.toUpperCase());

//8

for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log(i + " x " + j + " = " + i * j);
  }
}

// 9
let sixNumbers = [3, 12, 8, 25, 10, 17];
let countGreaterThan10 = 0;

for (let i = 0; i < sixNumbers.length; i++) {
  if (sixNumbers[i] > 10) {
    countGreaterThan10++;
  }
}
console.log(countGreaterThan10);

//10

let sentence = "I love learning JavaScript";

console.log(sentence.indexOf("learning"));

//11

let number = 7.45;

console.log(Math.round(number));
console.log(Math.floor(number));
console.log(Math.ceil(number));

//12
let randomNum1to20 = Math.floor(Math.random() * 20) + 1;

console.log(randomNum1to20);

//13

let stringNumber = "45.75";
let decimalNumber = parseFloat(stringNumber);

console.log(decimalNumber);
console.log(typeof decimalNumber);

//14

let students = ["Ali", "Sara", "Hassan", "Ahmed", "Fatima"];
let foundName = "Ahmed";
let isFound = false;

for (let i = 0; i < students.length; i++) {
  if (students[i] === foundName) {
    isFound = true;
  }
}
console.log(isFound);

//15

let score = 72;

if (score >= 80) {
  console.log("Excellent");
} else if (score >= 60) {
  console.log("Good");
} else if (score >= 40) {
  console.log("Average");
} else {
  console.log("Below Average");
}

//16
// question  samj n ahi aaya, last ka alaphabet ka u-index po cha hy ??
let myString = "JavaScript";

console.log(myString.charAt(2));
console.log(myString.charAt(myString.length - 1));

//17

let fiveItems = ["apple", "banana", "mango", "grapes", "orange"];
fiveItems.push("pineapple");
fiveItems.unshift("kiwi");

console.log(fiveItems);
//18

let itemsArray = ["pen", "pencil", "raber", "sharpener", "ruler"];
itemsArray.pop();
itemsArray.shift();

console.log(itemsArray);

//19

let splicedArray = ["one", "two", "three", "four", "five", "six"];

let newSplicedArray = splicedArray.splice(2, 2);

console.log(newSplicedArray);

//20

let fullName = "Rafay Shah";
let newName = fullName.replace("Rafay", "Ali");

console.log(newName);
//21

let isLoggedIn = true;
if (isLoggedIn) {
  console.log("Welcome");
} else {
  console.log("Please login");
}

//22

let age = 22;
let hasPermission = true;

if (age >= 18) {
  if (hasPermission === true) {
    console.log("Access Granted");
  }
} else {
  console.log("Access Denied");
}

//23

let reverseNumbers = [10, 20, 30, 40, 50];

for (let i = reverseNumbers.length - 1; i >= 0; i--) {
  console.log(reverseNumbers[i]);
}

//24

let mixedString = "Hello WORLD, Welcome to JavaScript";
let lowerString = mixedString.toLowerCase();
let replacedString = lowerString.replace("world", "pakistan");

console.log(replacedString);

//25
let promptNumber = prompt("Enter a number:");
promptNumber = parseInt(promptNumber);

if (promptNumber > 0) {
  console.log("Positive");
} else if (promptNumber < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}

//26
let decimalVal = 56.9;
let decimalString = decimalVal.toString();

console.log(decimalString);
console.log(typeof decimalString);

//27

let namesArray = ["Ali", "Sara", "Bilal", "Zainab"];
let hassanFound = false;

for (let i = 0; i < namesArray.length; i++) {
  if (namesArray[i] === "Hassan") {
    hassanFound = true;
  }
}
if (hassanFound) {
  console.log("Found");
} else {
  console.log("Not Found");
}

//28

// nahi samj aaya

//29

let randomNum1to100 = Math.floor(Math.random() * 100) + 1;

if (randomNum1to100 > 50) {
  console.log("Greater than 50");
} else {
  console.log("50 or below");
}

//30

let priceInput = prompt("Enter the price:");
let quantityInput = prompt("Enter the quantity:");

let totalPrice = Number(priceInput) * Number(quantityInput);

console.log("Total Price: " + totalPrice.toFixed(2));
