
// Day 3 - JavaScript Loops

// 1. Print Even Numbers
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// 2. Sum of Numbers Using for Loop
let sum = 0;

for (let i = 1; i <= 10; i++) {
    sum += i;
}

console.log("Sum:", sum);


// 3. Multiplication Table
let num = 7;

for (let i = 1; i <= 10; i++) {
    console.log(num, "x", i, "=", num * i);
}


// 4. Countdown Using while Loop
let i = 10;

while (i >= 1) {
    console.log(i);
    i--;
}


// 5. Sum Using while Loop
let counter = 1;
let total = 0;

while (counter <= 10) {
    total += counter;
    counter++;
}

console.log("Sum:", total);


// 6. break and continue
let value = 1;

while (value <= 10) {
    if (value === 5) {
        value++;
        continue;
    }

    if (value === 8) {
        break;
    }

    console.log(value);
    value++;
}


// 7. FizzBuzz
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else {
        console.log(i);
    }
}
