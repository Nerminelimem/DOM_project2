// ================================
// BEGINNER JS FUNCTIONS CHEAT SHEET
// ================================

// 1️- STRING MANIPULATION FUNCTIONS

// a) Reverse a string
function reverseString(str) {
  // Split string into array, reverse it, join back into string
  return str.split('').reverse().join('');
}
console.log(reverseString("hello")); // "olleh"

// b) Count characters in a string
function countCharacters(str) {
  return str.length; // length property returns number of characters
}
console.log(countCharacters("hello")); // 5

// c) Capitalize the first letter of each word
function capitalizeWords(sentence) {
  return sentence
    .split(' ') // split sentence into words
    .map(word => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize first letter
    .join(' '); // join words back into a sentence
}
console.log(capitalizeWords("hello world from javascript")); 
// "Hello World From Javascript"


// 2- ARRAY FUNCTIONS

// a) Find maximum value in an array
function findMax(arr) {
  return Math.max(...arr); // spread operator passes array elements to Math.max
}

// b) Find minimum value in an array
function findMin(arr) {
  return Math.min(...arr);
}

console.log(findMax([1, 5, 10, 3])); // 10
console.log(findMin([1, 5, 10, 3])); // 1

// c) Sum of array elements
function sumArray(arr) {
  return arr.reduce((sum, current) => sum + current, 0); // accumulate sum
}
console.log(sumArray([1, 2, 3, 4])); // 10

// d) Filter array based on a condition
function filterArray(arr, conditionFunc) {
  return arr.filter(conditionFunc); // filter keeps elements where conditionFunc returns true
}
// Example: keep only even numbers
console.log(filterArray([1, 2, 3, 4, 5, 6], x => x % 2 === 0)); // [2, 4, 6]


// 3️- MATHEMATICAL FUNCTIONS

// a) Factorial of a number
function factorial(n) {
  if (n === 0 || n === 1) return 1; // base case
  return n * factorial(n - 1); // recursive call
}
console.log(factorial(5)); // 120

// b) Prime number check
function isPrime(num) {
  if (num <= 1) return false; // 0 and 1 are not prime
  for (let i = 2; i <= Math.sqrt(num); i++) { // only check up to square root
    if (num % i === 0) return false; // divisible => not prime
  }
  return true;
}
console.log(isPrime(7));  // true
console.log(isPrime(10)); // false

// c) Fibonacci sequence up to n terms
function fibonacci(n) {
  const sequence = [0, 1]; // first two numbers
  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2]; // next = sum of previous two
  }
  return sequence.slice(0, n); // return first n terms
}
console.log(fibonacci(7)); // [0, 1, 1, 2, 3, 5, 8]
