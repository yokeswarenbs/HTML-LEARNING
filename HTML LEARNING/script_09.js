// # Day 01 – JavaScript Fundamentals

// 1. Variables and Data Types

const studentName = "Chinna";
let age = 20;
const dreamSalary = "3 Lakhs";
const isStudent = true;

console.log("=== Student Information ===");
console.log("Name:", studentName);
console.log("Age:", age);
console.log("Dream Salary:", dreamSalary);
console.log("Is Student:", isStudent);

age += 1;
console.log("Updated Age:", age);


// 2. Arithmetic Operators

const a = 20;
const b = 6;

console.log("\n=== Arithmetic Operators ===");
console.log("Addition:", a + b);
console.log("Subtraction:", a - b);
console.log("Multiplication:", a * b);
console.log("Division:", a / b);
console.log("Remainder:", a % b);
console.log("Exponent:", a ** b);


// 3. Comparison Operators

console.log("\n=== Comparison Operators ===");
console.log("Greater Than:", a > b);
console.log("Less Than:", a < b);
console.log("Greater Than or Equal:", a >= b);
console.log("Less Than or Equal:", a <= b);
console.log("Strict Equality:", a === b);
console.log("Strict Inequality:", a !== b);


// 4. Logical Operators

const hasLicense = false;
const hasID = true;

console.log("\n=== Logical Operators ===");
console.log("AND:", age >= 18 && hasLicense);
console.log("OR:", age >= 18 || hasLicense);
console.log("NOT:", !hasID);
console.log("Age and ID Check:", age >= 18 && hasID);


// 5. Assignment Operators

let score = 100;

console.log("\n=== Assignment Operators ===");

score += 50;
console.log("After Addition:", score);

score -= 20;
console.log("After Subtraction:", score);

score *= 2;
console.log("After Multiplication:", score);

score /= 4;
console.log("After Division:", score);

score %= 7;
console.log("After Modulus:", score);


// 6. Mini Project: Student Eligibility Checker

const candidateName = "Chinna";
const candidateAge = 20;
let marks = 75;
const hasAttendance = true;

console.log("\n=== Student Eligibility Checker ===");
console.log("Student:", candidateName);
console.log("Adult:", candidateAge >= 18);
console.log("Passed Marks Requirement:", marks >= 60);
console.log("Attendance Available:", hasAttendance);

const isEligible =
    candidateAge >= 18 &&
    marks >= 60 &&
    hasAttendance;

console.log("Eligible:", isEligible);

marks += 5;
console.log("Updated Marks:", marks);