// Day 29 - Closures


// 1. Create Counter
function createCounter() {
    let count = 0;

    function increment() {
        count++;
    }

    function decrement() {
        count--;
    }

    function getCount() {
        return count;
    }

    return { increment, decrement, getCount };
}

const counter = createCounter();

counter.increment();
counter.increment();
counter.increment();

console.log(counter.getCount()); // 3

counter.decrement();

console.log(counter.getCount()); // 2


// 2. Bank Account
function createBankAccount(initialBalance) {

    function deposit(amount) {
        if (amount <= 0) {
            return false;
        }

        initialBalance += amount;
        return true;
    }

    function withdraw(amount) {
        if (amount <= 0 || amount > initialBalance) {
            return false;
        }

        initialBalance -= amount;
        return true;
    }

    function getBalance() {
        return initialBalance;
    }

    return { deposit, withdraw, getBalance };
}

const account = createBankAccount(1000);

account.deposit(500);
console.log(account.getBalance()); // 1500

account.withdraw(300);
console.log(account.getBalance()); // 1200


// 3. Password Manager
function createPassword(initialPassword) {

    let password = initialPassword;

    function changePassword(current, alter) {
        if (password === current && alter.trim() !== "") {
            password = alter;
            return true;
        }

        return false;
    }

    function check(pass) {
        return pass === password;
    }

    return { changePassword, check };
}

const user = createPassword("hello123");

console.log(user.check("hello123")); // true

console.log(user.changePassword("hello123", "newpass")); // true

console.log(user.check("hello123")); // false
console.log(user.check("newpass"));  // true