
// Day 13 - JavaScript Practice

// 1. Calculate Total
function calculateTotal(price, quantity) {
    return price * quantity;
}
console.log(calculateTotal(250, 4));


// 2. Celsius to Fahrenheit
const celsiusToFahrenheit = celsius => (celsius * (9 / 5)) + 32;
console.log(celsiusToFahrenheit(25));


// 3. Find Largest Number
const findLargest = numbers => {
    let largest = numbers[0];

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] > largest) {
            largest = numbers[i];
        }
    }

    return largest;
};
console.log(findLargest([12, 45, 7, 89, 23]));


// 4. Count Even Numbers
const countEven = numbers => {
    let count = 0;

    for (let i = 0; i < numbers.length; i++) {
        if (numbers[i] % 2 === 0) {
            count += 1;
        }
    }

    return count;
};
console.log(countEven([1, 2, 4, 7, 8, 11, 12]));
