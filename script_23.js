// Challenge 1: Filter, sort and map
const students = [
    { name: "Arun", marks: 85 },
    { name: "Bala", marks: 65 },
    { name: "Charan", marks: 95 },
    { name: "David", marks: 75 }
];

const studentResult = students
    .filter(a => a.marks > 80)
    .sort((a, b) => b.marks - a.marks)
    .map(a => a.name);

console.log(studentResult);


// Challenge 2: Multiple filter conditions
const products = [
    { name: "Laptop", price: 50000, stock: 5 },
    { name: "Mouse", price: 500, stock: 0 },
    { name: "Keyboard", price: 1500, stock: 8 },
    { name: "Monitor", price: 12000, stock: 3 }
];

const productResult = products
    .filter(a => a.stock > 0 && a.price < 15000)
    .sort((a, b) => a.price - b.price)
    .map(a => a.name);

console.log(productResult);


// Challenge 3: Object transformation
const employees = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 45000 },
    { name: "Charan", salary: 25000 }
];

const employeeResult = employees
    .filter(a => a.salary > 30000)
    .map(a => ({
        name: a.name,
        annualSalary: a.salary * 12
    }));

console.log(employeeResult);


// Challenge 4: Complete method chaining
const orders = [
    { item: "Laptop", price: 50000, quantity: 1 },
    { item: "Mouse", price: 500, quantity: 3 },
    { item: "Keyboard", price: 1500, quantity: 2 },
    { item: "Monitor", price: 12000, quantity: 1 },
    { item: "Headphones", price: 2000, quantity: 0 }
];

const orderResult = orders
    .filter(a => a.quantity > 0)
    .map(a => ({
        name: a.item,
        total: a.price * a.quantity
    }))
    .sort((a, b) => b.total - a.total)
    .reduce((sum, num) => sum + num.total, 0);

console.log(orderResult); // 66500