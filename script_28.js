// Day 28 - JavaScript Closures

// 1. Basic Closure - Counter

function createCounter() {
    let count = 10;

    function inner() {
        return count += 5;
    }

    return inner;
}

const counter = createCounter();

console.log(counter()); // 15
console.log(counter()); // 20
console.log(counter()); // 25
console.log(counter()); // 30


// 2. Bank Account - Private Variables

function createBankAccount() {
    let balance = 500;

    function deposit(amount) {
        balance = balance + amount;
    }

    function withdrawl(amount) {
        balance = balance - amount;
    }

    function checkBalance() {
        return balance;
    }

    return {
        deposit,
        withdrawl,
        checkBalance
    };
}

const account = createBankAccount();

account.deposit(500);
account.withdrawl(200);

console.log(account.checkBalance()); // 800