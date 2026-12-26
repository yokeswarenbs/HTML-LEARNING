
// Day 24 - Object Destructuring

// 1. Basic destructuring
const item = {
    product: "Laptop",
    price: 55000,
    brand: "ASUS"
};

const { product, price } = item;

console.log(product);
console.log(price);


// 2. Renaming variables
const { brand: company } = item;

console.log(company);


// 3. Default values
const { category = "Electronics" } = item;

console.log(category);


// 4. Combining destructuring
const user = {
    username: "Chinna",
    level: 25
};

const {
    username: name,
    level,
    rank = "Beginner"
} = user;

console.log(name);
console.log(level);
console.log(rank);


// 5. Nested destructuring
const student = {
    name: "Alex",
    marks: {
        maths: 90,
        science: 85
    }
};

const {
    marks: { maths, science }
} = student;

console.log(maths);
console.log(science);


// 6. Combined nested destructuring
const employee = {
    firstName: "John",
    salary: 50000,
    address: {
        city: "Chennai",
        country: "India"
    }
};

const {
    firstName: Name,
    salary: employeeSalary,
    address: { city },
    role = "Developer"
} = employee;

console.log(Name);
console.log(employeeSalary);
console.log(city);
console.log(role);
