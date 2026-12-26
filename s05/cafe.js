// S05 - Assignment 3: cafe.js
// Goal: Determine whether a cafe is open, closing soon, or closed based on current and closing times.

const hour = 22;
const minute = 45;
const closeHour = 22;
const closeMinute = 30;

const currentMinutes = hour * 60 + minute;
const closeMinutes = closeHour * 60 + closeMinute;
const minutesLeft = closeMinutes - currentMinutes;

let message;

// Compare total minutes from midnight instead of closeMinutes vs minutesLeft.
if (currentMinutes >= closeMinutes) {
  message = "კაფე დაკეტილია";
} else if (minutesLeft <= 30) {
  message = `დაკეტვამდე ${minutesLeft} წუთია - ჩქარა!`;
} else {
  message = "კაფე ღიაა";
}

console.log(`ახლა ${hour}:${minute} - ${message}`);
