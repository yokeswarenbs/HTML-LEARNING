
// Task 1: Sort employees by salary (ascending)

const employees = [
    { name: "Arun", salary: 30000, rating: 8 },
    { name: "Bala", salary: 45000, rating: 6 },
    { name: "Charan", salary: 25000, rating: 9 },
    { name: "David", salary: 60000, rating: 7 },
    { name: "Ethan", salary: 50000, rating: 9 }
];

const salaryAscending = [...employees]
    .sort((a, b) => a.salary - b.salary);

console.log(salaryAscending);


// Task 2: Sort by salary (descending), return name and salary

const salaryDescending = [...employees]
    .sort((a, b) => b.salary - a.salary)
    .map(a => ({
        name: a.name,
        salary: a.salary
    }));

console.log(salaryDescending);


// Task 3: Sort by rating (descending)

const ratingDescending = [...employees]
    .sort((a, b) => b.rating - a.rating)
    .map(a => ({
        name: a.name,
        rating: a.rating,
        salary: a.salary
    }));

console.log(ratingDescending);


// Task 4: Filter + Sort + Map

const employeeData = [
    { name: "Arun", salary: 30000, rating: 8, department: "IT" },
    { name: "Bala", salary: 45000, rating: 6, department: "HR" },
    { name: "Charan", salary: 25000, rating: 9, department: "IT" },
    { name: "David", salary: 60000, rating: 7, department: "Sales" },
    { name: "Ethan", salary: 50000, rating: 9, department: "IT" },
    { name: "Frank", salary: 70000, rating: 10, department: "HR" }
];

const topEmployees = [...employeeData]
    .filter(a => a.rating >= 8)
    .sort((a, b) => b.salary - a.salary)
    .map(a => ({
        name: a.name,
        salary: a.salary,
        department: a.department
    }));

console.log(topEmployees);
