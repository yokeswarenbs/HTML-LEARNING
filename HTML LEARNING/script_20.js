// Day 20 - Sorting, forEach and Method Chaining

const numbers = [45, 12, 89, 23, 67];

// Ascending and descending
console.log([...numbers].sort((a, b) => a - b));
console.log([...numbers].sort((a, b) => b - a));

// Sorting strings
const names = ["David", "Arun", "Charan", "Bala"];

names.sort((a, b) => a.localeCompare(b));
console.log(names);

// forEach
const scores = [45, 67, 89, 92];

scores.forEach(score => {
    console.log(score);
});

// Sorting objects
const students = [
    { name: "Arun", marks: 85 },
    { name: "Bala", marks: 65 },
    { name: "Charan", marks: 95 }
];

students.sort((a, b) => b.marks - a.marks);
console.log(students);

// Method chaining
const employees = [
    { name: "Arun", salary: 30000, rating: 8 },
    { name: "Bala", salary: 45000, rating: 6 },
    { name: "Charan", salary: 25000, rating: 9 },
    { name: "David", salary: 60000, rating: 7 },
    { name: "Ethan", salary: 50000, rating: 9 }
];

const result = employees
    .filter(a => a.rating >= 8)
    .sort((a, b) => b.salary - a.salary)
    .map(a => a.name);

console.log(result);