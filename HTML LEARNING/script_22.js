// Challenge 1: Sort by highest salary

const employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 45000 },
    { name: "Charan", salary: 25000 },
    { name: "David", salary: 60000 },
    { name: "Ethan", salary: 50000 }
];

const result1 = employees
    .sort((a, b) => b.salary - a.salary)
    .map(a => a.name);

console.log(result1);


// Challenge 2: Filter and sort

const result2 = employees
    .filter(a => a.salary > 30000)
    .sort((a, b) => a.salary - b.salary)
    .map(a => a.name);

console.log(result2);


// Challenge 3: some() and every()

const scores = [45, 67, 89, 92, 56];

const result3 = scores.some(a => a > 90);
const result4 = scores.every(a => a >= 40);

console.log(result3);
console.log(result4);


// Challenge 4: some() and every() with objects

const products = [
    { name: "Laptop", price: 50000, stock: 5 },
    { name: "Mouse", price: 500, stock: 0 },
    { name: "Keyboard", price: 1500, stock: 10 },
    { name: "Monitor", price: 12000, stock: 3 }
];

const result5 = products.some(a => a.stock === 0);
const result6 = products.every(a => a.price > 400);
const result7 = products.every(a => a.stock > 0);

console.log(result5);
console.log(result6);
console.log(result7);


// Challenge 5: findIndex()

const students = [
    { name: "Arun", score: 65 },
    { name: "Bala", score: 82 },
    { name: "Charan", score: 45 },
    { name: "David", score: 95 },
    { name: "Ethan", score: 72 }
];

const result8 = students.findIndex(a => a.score > 80);

console.log(result8);