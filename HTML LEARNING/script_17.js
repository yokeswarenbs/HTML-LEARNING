
// Challenge 1: Object.keys(), Object.values(), Object.entries()

const student = {
    name: "Kumar",
    age: 21,
    grade: "A"
};

console.log(Object.keys(student));
console.log(Object.values(student));
console.log(Object.entries(student));


// Challenge 2: Object.entries() + for...of

const product = {
    name: "Laptop",
    price: 50000,
    stock: 5
};

for (let [key, value] of Object.entries(product)) {
    console.log(key, ":", value);
}


// Challenge 3: Modify Existing Object

const employees1 = {
    Arun: 30000,
    Bala: 55000,
    Charan: 45000,
    David: 70000
};

for (let [name, salary] of Object.entries(employees1)) {
    if (salary < 50000) {
        employees1[name] = salary * 1.15;
    }
}

console.log(employees1);


// Challenge 4: Create a New Object

const employees2 = {
    Arun: 30000,
    Bala: 55000,
    Charan: 45000,
    David: 70000,
    Ethan: 25000
};

let updatedEmployees = {};

for (let [name, salary] of Object.entries(employees2)) {
    if (salary < 50000) {
        updatedEmployees[name] = salary * 1.15;
    } else {
        updatedEmployees[name] = salary * 1.10;
    }
}

console.log(updatedEmployees);
console.log(employees2);


// Challenge 5: Employee Performance Analysis

const employees3 = {
    Arun: { salary: 30000, performance: 85 },
    Bala: { salary: 55000, performance: 65 },
    Charan: { salary: 45000, performance: 95 },
    David: { salary: 70000, performance: 45 },
    Ethan: { salary: 25000, performance: 75 }
};

let employeeResult = {};

for (let [name, data] of Object.entries(employees3)) {

    let bonus;

    if (data.performance >= 90) {
        bonus = data.salary * 0.20;
    } 
    else if (data.performance >= 75) {
        bonus = data.salary * 0.10;
    } 
    else {
        bonus = data.salary * 0.05;
    }

    employeeResult[name] = {
        originalSalary: data.salary,
        performance: data.performance,
        bonus: bonus,
        finalSalary: data.salary + bonus
    };
}

console.log(employeeResult);
console.log(employees3);
