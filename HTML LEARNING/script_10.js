
// Day 10 - JavaScript
// Topic: Conditional Statements

// 1. Age Checker
const age = 18;

if (age < 13) {
    console.log("Child");
} else if (age <= 19) {
    console.log("Teenager");
} else {
    console.log("Adult");
}

// 2. Grade Calculator
const mark = 40;

if (mark < 0 || mark > 100) {
    console.log("Invalid Marks");
} else if (mark >= 90) {
    console.log("A Grade");
} else if (mark >= 80) {
    console.log("B Grade");
} else if (mark >= 70) {
    console.log("C Grade");
} else if (mark >= 60) {
    console.log("D Grade");
} else {
    console.log("Fail");
}

// 3. Even/Odd and Number Sign
const num = 8;

if (num % 2 === 0) {
    console.log("Even");
} else {
    console.log("Odd");
}

if (num > 0) {
    console.log("Positive");
} else if (num < 0) {
    console.log("Negative");
} else {
    console.log("Zero");
}

// 4. Login Validator
const username = "admin";
const password = "12345";
const user = "chinna";
const pass = "12345";

if (username === user && password === pass) {
    console.log("Login Successful");
} else if (username !== user && password === pass) {
    console.log("Invalid Username");
} else if (username === user && password !== pass) {
    console.log("Invalid Password");
} else {
    console.log("Invalid Credentials");
}

// 5. Largest, Smallest and Equality
const a = 20;
const b = 20;
const c = 25;

if (a >= b && a >= c) {
    console.log("Largest:", a);
} else if (b >= a && b >= c) {
    console.log("Largest:", b);
} else {
    console.log("Largest:", c);
}

if (a <= b && a <= c) {
    console.log("Smallest:", a);
} else if (b <= a && b <= c) {
    console.log("Smallest:", b);
} else {
    console.log("Smallest:", c);
}

if (a === b || b === c || a === c) {
    console.log("Two or more numbers are equal");
} else {
    console.log("All numbers are different");
}

// 6. Leap Year Checker
const year = 2024;

if (year % 400 === 0) {
    console.log("Leap Year");
} else if (year % 100 === 0) {
    console.log("Not a Leap Year");
} else if (year % 4 === 0) {
    console.log("Leap Year");
} else {
    console.log("Not a Leap Year");
}
