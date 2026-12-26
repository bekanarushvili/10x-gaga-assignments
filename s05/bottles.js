// S05 - Assignment 1: bottles.js
// Goal: Calculate total water needed for a trip and how many 5-liter bottles must be bought.

const people = 7;
const litersPerPerson = 2;
const bottleSize = 5;

const totalLiters = people * litersPerPerson;
const remainder = totalLiters % bottleSize;
const fullBottles = (totalLiters - remainder) / bottleSize;

// Partial bottles cannot be bought, so any non-zero remainder adds one bottle.
let bottlesNeeded = fullBottles;
if (remainder > 0) {
  bottlesNeeded = fullBottles + 1;
}

console.log(`საჭიროა ${totalLiters} ლიტრი - იყიდე ${bottlesNeeded} ბოთლი`);
