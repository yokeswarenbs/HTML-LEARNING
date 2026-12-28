
// Day 25 - Spread and Rest Operators

// 1. Copying an array using spread
const numbers = [10, 20, 30];

const copy = [...numbers];

copy.push(40);

console.log(numbers);
console.log(copy);


// 2. Combining arrays using spread
const a = [1, 2, 3];
const b = [4, 5, 6];

const combined = [...a, ...b];

console.log(combined);


// 3. Sorting without modifying original array
const nums = [30, 10, 50, 20];

const newNums = [...nums, 40];

newNums.sort((a, b) => a - b);

console.log(newNums);
console.log(nums);


// 4. Updating objects using spread
const user = {
    name: "Arun",
    age: 21
};

const updatedUser = {
    ...user,
    age: 22
};

console.log(updatedUser);


// 5. Collecting arguments using rest
function total(...numbers) {
    console.log(numbers);
}

total(10, 20, 30, 40);


// 6. First parameter and remaining arguments
function calculate(first, ...rest) {
    console.log(first);
    console.log(rest);
}

calculate(10, 20, 30, 40);


// 7. Combining rest and spread with Math.max()
function maximum(...nums) {
    return Math.max(...nums);
}

console.log(maximum(12, 45, 7, 89, 23));


// 8. Adding an employee using spread
const employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 35000 }
];

const updatedEmployees = [
    ...employees,
    { name: "David", salary: 40000 }
];

console.log(updatedEmployees);


// 9. Updating employee salary using map and spread
const staff = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 35000 },
    { name: "David", salary: 40000 }
];

const updatedStaff = staff.map(a => ({
    ...a,
    salary: a.name === "Arun" ? 35000 : a.salary
}));

console.log(updatedStaff);


// 10. Updating multiple product prices
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mouse", price: 500 },
    { name: "Keyboard", price: 1500 },
    { name: "Monitor", price: 12000 }
];

const updatedProducts = products.map(a => ({
    ...a,
    price: a.name === "Laptop" ? 55000 :
           a.name === "Mouse" ? 700 :
           a.price
}));

console.log(updatedProducts);


// 11. Adding student status using map and ternary
const students = [
    { name: "Arun", marks: 75 },
    { name: "Bala", marks: 45 },
    { name: "David", marks: 90 },
    { name: "Kiran", marks: 60 }
];

const result = students.map(a => ({
    ...a,
    status: a.marks >= 50 ? "Pass" : "Fail"
}));

console.log(result);
