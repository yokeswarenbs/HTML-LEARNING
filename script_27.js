// Day 27 - Closures

// 1. Basic Closure

function outer() {
    let message = "Hello";

    function inner() {
        console.log(message);
    }

    return inner;
}

const result = outer();
result();


// 2. Counter using Closure

function createCounter() {
    let count = 0;

    function increment() {
        count++;
        return count;
    }

    return increment;
}

const counter = createCounter();

console.log(counter());
console.log(counter());
console.log(counter());
console.log(counter());


// 3. Independent Counters

const counter1 = createCounter();
const counter2 = createCounter();

console.log(counter1());
console.log(counter1());
console.log(counter2());
console.log(counter1());
console.log(counter2());


// 4. Bank Account using Closure

function createBankaccount() {
    let balance = 1000;

    function deposit(amount) {
        balance = balance + amount;
    }

    function checkBalance() {
        return balance;
    }

    return { deposit, checkBalance };
}

const account = createBankaccount();

account.deposit(500);
console.log(account.checkBalance());

account.deposit(1000);
console.log(account.checkBalance());

console.log(account.balance); // undefined