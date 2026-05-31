// 1. trim() – String ke side ke space hataoKya karta hai: String ke start aur end ke extra space remove karta hai. Middle ke space ko touch nahi karta. 
// Original string change nahi hota – naya string return karta hai.

let text = " Hello World! ";
let result = text.trim();

console.log(result); // "Hello World!"
console.log(text); // " Hello World! "

// 2. every() – Sab pass karte hain kya?Kya karta hai: Array ke har element ko check karta hai. Agar sab condition pass kare to true, ek bhi fail hua to false.

let ages = [19, 22, 35, 40];
let allAdults = ages.every(age => age > 18);
console.log(allAdults); // true

let ages2 = [19, 16, 35];
console.log(ages2.every(age => age > 18)); // false

// 3. some() – Koi ek pass hai kya?Kya karta hai: Array me kam se kam ek element condition pass kare to true.

let marks = [45, 28, 80, 34];
let hasFailed = marks.some(mark => mark < 33);
console.log(hasFailed); // true, kyunki 28 hai

let marks2 = [45, 80, 34];
console.log(marks2.some(mark => mark < 33)); // false

// 4. reduce() – Sabko jod kar ek value banaoKya karta hai: Pure array ko ghuma kar ek single value nikalta hai. accumulator = ab tak ka total, currentValue = current item.

let itemsPrice = [100, 200, 300, 400];
let totalPrice = itemsPrice.reduce((acc, curr) => {
    return acc + curr;
}, 0); // 0 = starting value
console.log(totalPrice); // 1000