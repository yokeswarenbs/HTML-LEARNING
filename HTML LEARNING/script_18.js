// Task 1: Filter active employees

const employees = [
    { name: "Arun", salary: 30000, active: true },
    { name: "Bala", salary: 45000, active: false },
    { name: "Charan", salary: 60000, active: true },
    { name: "David", salary: 25000, active: true },
    { name: "Ethan", salary: 80000, active: false }
];

let active = employees.filter(function(employee) {
    return employee.active === true;
});

console.log(active);


// Task 2: Increase salaries by 15%

let updated = employees.map(function(employee) {
    return {
        name: employee.name,
        salary: employee.salary * 1.15
    };
});

console.log(updated);


// Task 3: Filter employees earning above 40000
// Convert array into an object using reduce()

let filtered = employees.filter(function(employee) {
    return employee.salary > 40000;
});

let result = filtered.reduce(function(acc, employee) {
    acc[employee.name] = employee.salary;
    return acc;
}, {});

console.log(result);