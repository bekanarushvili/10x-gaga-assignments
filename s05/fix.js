// S05 - Assignment 2: fix.js
// Goal: Fix syntax, type, runtime, and logic bugs in the grade and bonus calculation.

const student = "გიო";
const homework = 30;
const exam = 65;
const total = homework + exam;

if (total >= 91) {
  console.log(`${student}: ფრიადი`);
} else if (total >= 51) {
  //
  console.log(`${student}: ჩააბარა`);
} else {
  console.log(`${student}: ვერ ჩააბარა`);
}

let bonus = 5;
bonus = bonus + 1;

console.log(`ბონუსი: ${bonus}`);
console.log("ქულა: " + total);
