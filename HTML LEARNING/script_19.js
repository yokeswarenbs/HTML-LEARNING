
// DAY 19 - JAVASCRIPT

// TASK 1: Filter employees by performance rating

const employees1 = [
    {
        name: "Arun",
        department: "IT",
        salary: 30000,
        performance: { rating: 8, projects: 4 }
    },
    {
        name: "Bala",
        department: "HR",
        salary: 25000,
        performance: { rating: 6, projects: 2 }
    },
    {
        name: "Charan",
        department: "IT",
        salary: 40000,
        performance: { rating: 9, projects: 5 }
    },
    {
        name: "David",
        department: "Finance",
        salary: 35000,
        performance: { rating: 5, projects: 3 }
    }
];

const highPerformers = employees1.filter(
    employee => employee.performance.rating > 7
);

console.log("TASK 1: High Performers");
console.log(highPerformers);


// TASK 2: Filter employees by department

const itEmployees = employees1.filter(
    employee => employee.department === "IT"
);

console.log("\nTASK 2: IT Employees");
console.log(itEmployees);


// TASK 3: Highest and lowest salary

const employees2 = [
    { name: "Arun", salary: 30000 },
    { name: "Bala", salary: 25000 },
    { name: "Charan", salary: 40000 },
    { name: "David", salary: 35000 },
    { name: "Ethan", salary: 50000 }
];

let highest = employees2[0].salary;
let lowest = employees2[0].salary;

let highestEmployee = employees2[0].name;
let lowestEmployee = employees2[0].name;

for (const employee of employees2) {
    if (employee.salary > highest) {
        highest = employee.salary;
        highestEmployee = employee.name;
    }

    if (employee.salary < lowest) {
        lowest = employee.salary;
        lowestEmployee = employee.name;
    }
}

console.log("\nTASK 3: Salary Analysis");
console.log("Highest:", highestEmployee, highest);
console.log("Lowest:", lowestEmployee, lowest);
console.log("Difference:", highest - lowest);


// TASK 4: Average performance rating

const employees3 = [
    { name: "Arun", rating: 8 },
    { name: "Bala", rating: 6 },
    { name: "Charan", rating: 9 },
    { name: "David", rating: 7 }
];

const total = employees3.reduce((sum, employee) => {
    return sum + employee.rating;
}, 0);

const average = total / employees3.length;

console.log("\nTASK 4: Average Rating");
console.log("Total:", total);
console.log("Average:", average);
