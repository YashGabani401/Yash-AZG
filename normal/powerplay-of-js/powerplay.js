                                        // PowerPlay of JS
                    // Basic Loops / Number Printing
// 1.
console.log('01. Print numbers from 1 to 100 using a loop.');
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 2.
console.log('\n02. Print numbers from 100 to 1 using a loop.');
for (let i = 100; i >= 1; i--) {
    console.log(i);
}

// 3.
console.log('\n03. Print the multiplication table of 5 using a loop.');
let table = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`5 * ${i} = ${table * i}`);
}

// 4.
console.log('\n04. Print all odd numbers from 1 to 100.');
for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// 5.
console.log('\n05. Print all even numbers from 1 to 100.');
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 6.
console.log('\n06. Find the sum of numbers from 1 to 100.');
let sum = null;

for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(`sum of numbers from 1 to 100 is ${sum}`);

// 7.
console.log('\n07. Count the number of digits in an integer.');
let digits = 123456;
let total = null;

do {
    digits /= 10;
    digits--;
    total++
} while (digits > 0);
console.log(`total digits is ${total}`);

// 8.
console.log('\n08. Reverse the digits of a number.');
let digits2 = 123456;
let reverseDigits = null;

do {
    let lastDigit = digits2 % 10;
    reverseDigits = reverseDigits * 10 + lastDigit;
    digits2 = Math.floor(digits2 / 10);
} while (digits2 > 0);
console.log(`reversed digits is ${reverseDigits}`);

// 9.
console.log('\n09. Check if a number is a palindrome.');
let palindrome = 2002;
let lastPalindrome = null;
let reversePalindrome = null;
let defaultPalindrome = palindrome;

do {
    if (typeof palindrome !== 'number') {
        console.log('error: invalid value');
        break;
    }
    lastPalindrome = palindrome % 10;
    reversePalindrome = reversePalindrome * 10 + lastPalindrome;
    palindrome = Math.floor(palindrome / 10);
} while (palindrome > 0);

if (typeof reversePalindrome === 'number') {
    if (defaultPalindrome === reversePalindrome) {
        console.log(`${defaultPalindrome} is a palindrome number`);
    } else {
        console.log(`${defaultPalindrome} is not a palindrome number`);
    }
}

// 11.
console.log('\n11. Find the factorial of a number.');
let factorialNum = 4;
let result = 1;

if (typeof factorialNum !== 'number') {
    console.log('error: invalid value');
} else {
    for (let i = 1; i <= factorialNum; i++) {
        result *= i;
    }
    console.log(result);
}

                    // Basic Condition Checking
// 12.
console.log('\n12. Find the largest of two numbers.');
let large1 = 10;
let large2 = 20;

if (large1 > large2) {
    console.log(`${large1} is the largest number than ${large2}`);
} else {
    console.log(`${large2} is the largest number than ${large1}`);
}

// 13.
console.log('\n13. Find the largest of three numbers.');
let large3 = 10;
let large4 = 20;
let large5 = 30;

if (large3 > large4 && large3 > large5) {
    console.log(`${large3} is the largest number than ${large4} and ${large5}`);
} else if (large4 > large3 && large4 > large5) {
    console.log(`${large4} is the largest number than ${large3} and ${large5}`);
} else {
    console.log(`${large5} is the largest number than ${large3} and ${large4}`);
}

// 14.
console.log('\n14. Check whether a number is positive, negative, or zero.');
let number = 1;

if (number > 0) {
    console.log(`${number} is a positive number`);
} else if (number < 0) {
    console.log(`${number} is a negative number`);
} else {
    console.log(`${number} is a zero`);
}

// 15.
console.log('\n15. Check whether a number is even or odd using a function (or IF).');
let number1 = 1;

if (number1 % 2 === 0) {
    console.log(`${number1} is a even number`);
} else {
    console.log(`${number1} is a odd number`);
}

                    // Simple Conversions (Math + Variables)
// 20.
console.log('\n20. Convert days into years, months, and days.');
let days = 365;

if (days >= 365) {
    console.log('year = 1');
    console.log('months = 12');
    console.log('days = 365');
}

// 21.
console.log('\n21. Convert seconds into hours, minutes, and seconds.');
let seconds = 3600;

if (seconds >= 3600) {
    console.log('hour = 1');
    console.log('minutes = 60');
    console.log('seconds = 3600');
}