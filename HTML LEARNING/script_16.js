
// QUESTION 1: Array Sum using reduce()

const nums = [10, 20, 30, 40];

const total = nums.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(total);


// QUESTION 2: Total Employee Salaries

const employees1 = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 45000 },
    { name: "Charan", salary: 60000 },
    { name: "David", salary: 25000 }
];

const salaryTotal = employees1.reduce((sum, num) => {
    return sum + num.salary;
}, 0);

console.log(salaryTotal);


// QUESTION 3: Total Salary of Active Employees

const employees2 = [
    { name: "Arun", salary: 30000, active: true },
    { name: "Bala", salary: 45000, active: false },
    { name: "Charan", salary: 60000, active: true },
    { name: "David", salary: 25000, active: true },
    { name: "Ethan", salary: 80000, active: false }
];

let a = employees2.filter(item => item.active === true);

let b = a.reduce((sum, num) => {
    return sum + num.salary;
}, 0);

console.log(b);


// QUESTION 4: Filter + Map + Reduce
// Active employees receive a 10% increment.

const employees3 = [
    { name: "Arun", salary: 30000, active: true },
    { name: "Bala", salary: 45000, active: false },
    { name: "Charan", salary: 60000, active: true },
    { name: "David", salary: 25000, active: true },
    { name: "Ethan", salary: 80000, active: false }
];

let active = employees3.filter(item => item.active === true);

let incremented = active.map(item => item.salary * 1.10);

let finalTotal = incremented.reduce((sum, num) => {
    return sum + num;
}, 0);

console.log(finalTotal);
