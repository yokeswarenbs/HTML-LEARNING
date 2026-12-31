
// Day 30 - Asynchronous JavaScript and Callbacks

// 1. Synchronous vs Asynchronous
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 1000);

console.log("Third");


// 2. Basic Callback
function first() {
    console.log("A");
}

function second(callback) {
    callback();
    console.log("B");
}

second(first);


// 3. Callback Execution Order
function greet() {
    console.log("Hello");
}

function welcome(callback) {
    console.log("Welcome");
    callback();
    console.log("Goodbye");
}

welcome(greet);


// 4. Callback with Parameters
function calculate(a, b, callback) {
    let result = a + b;
    callback(result);
}

function display(result) {
    console.log(result);
}

calculate(10, 20, display);
