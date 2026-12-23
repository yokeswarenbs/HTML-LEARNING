
// Task 1: Products
const products = [
    { name: "Laptop", price: 50000, stock: 5 },
    { name: "Mouse", price: 500, stock: 20 },
    { name: "Keyboard", price: 1500, stock: 0 },
    { name: "Monitor", price: 12000, stock: 8 },
    { name: "Headphones", price: 2500, stock: 3 }
];

let a = products.filter(item => item.stock > 0);

let b = a.map(item => ({
    ...item,
    price: item.price + item.price / 10
}));

let c = b.find(item => item.price > 10000);
console.log(c);


// Task 2: Players
const players = [
    { name: "Ravi", score: 80, active: true },
    { name: "Arun", score: 45, active: false },
    { name: "Kiran", score: 95, active: true },
    { name: "Sam", score: 60, active: true }
];

let d = players.filter(item => item.active === true);

let e = d.map(item => ({
    ...item,
    score: item.score + item.score / 10
}));

let f = e.find(item => item.score > 90);
console.log(f);


// Task 3: Employees
const employees = [
    { name: "Arun", salary: 30000, active: true },
    { name: "Bala", salary: 45000, active: false },
    { name: "Charan", salary: 60000, active: true },
    { name: "David", salary: 25000, active: true },
    { name: "Ethan", salary: 80000, active: false }
];

let g = employees.filter(item => item.active === true);

let h = g.map(item => ({
    ...item,
    salary: item.salary * 1.15
}));

let i = h.find(item => item.salary > 50000);
console.log(i);
