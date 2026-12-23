
// Day 14 - JavaScript Array Methods

// push()
let nums = [10, 20, 30];
nums.push(40);
console.log(nums);

// pop()
nums.pop();
console.log(nums);

// unshift()
nums.unshift(5);
console.log(nums);

// shift()
nums.shift();
console.log(nums);


// map() - Squares

let numbers = [2, 4, 6, 8];

let square = numbers.map(num => num ** 2);
console.log(square);


// map() - Uppercase

let names = ["arun", "bala", "charan"];

let upper = names.map(word => word.toUpperCase());
console.log(upper);


// filter() - Greater than 10

let values = [12, 5, 18, 7, 20, 3];

let digit = values.filter(num => num > 10);
console.log(digit);


// filter() + map()

let arr = [2, 5, 8, 11, 14, 17];

let filtered = arr.filter(num => num > 7);
let squared = filtered.map(num => num ** 2);

console.log(squared);


// Method Chaining

let chained = arr
    .filter(num => num > 7)
    .map(num => num ** 2);

console.log(chained);


// find()

let ages = [12, 16, 21, 25, 30];

let first = ages.find(num => num >= 20);
console.log(first);


// Mini Challenge - filter + map + find

let prices = [100, 250, 50, 400, 150];

let a = prices.filter(num => num > 100);
let b = a.map(num => num + num / 10);
let c = b.find(num => num > 200);

console.log(c);
