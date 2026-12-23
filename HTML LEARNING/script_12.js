const calculateMark = (a) =>{
    if (a >= 90){
        return "A Grade"
    }
    else if (a >= 75 ){
        return "B Grade"
    }
    else if(a >= 50){
        return "C Grade"
    }
    else{
        return "Fail"
    }
}
console.log(calculateMark(60))
console.log(calculateMark(95))
// 1. Function Declaration

function greet(name) {
    console.log("Hello", name);
}

greet("Chinna");
greet("Luffy");
greet("Ayanokoji");


// 2. Return Values

function add(a, b) {
    return a + b;
}

let result = add(10, 20);
console.log(result);


// 3. Function Expression

const square = function(a) {
    return a ** 2;
};

let squareResult = square(7);
console.log(squareResult);


// 4. Arrow Function

const isEven = a => a % 2 == 0;

console.log(isEven(7));
console.log(isEven(10));


// 5. Student Grade Calculator

const calculateGrade = (a) => {
    if (a >= 90) {
        return "A Grade";
    }
    else if (a >= 75) {
        return "B Grade";
    }
    else if (a >= 50) {
        return "C Grade";
    }
    else {
        return "Fail";
    }
};

console.log(calculateGrade(60));
console.log(calculateGrade(95));
console.log(calculateGrade(80));
console.log(calculateGrade(65));
console.log(calculateGrade(35));

console.log(calculateGrade(80));
console.log(calculateGrade(65));
console.log(calculateGrade(35));