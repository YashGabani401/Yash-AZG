                                        // ===== JavaScript String =====
// 1.
console.log('1. Write a program to count the number of characters in the string "Hello World".');
let countLength = 'Hello world';

console.log(countLength.length);

// 2.
console.log('\n2. Write a program to convert the string "Dhruvin" into uppercase and lowercase.');
let convertCase = 'Dhruvin';

console.log(`uppercase: ${convertCase.toUpperCase()}\nlowercase: ${convertCase.toLowerCase()}`);

// 3.
console.log('\n3. Write a program to print the first and last character of the string "javascript".');
let stringChar = 'javascript';

console.log(`first character: ${stringChar.charAt(0)}\nlast character: ${stringChar.charAt(9)}`);

// 4.
console.log('\n4. Write a program to capitalize only the first letter of the word "react".');
let convertFirstToCap = 'react';
let firstLetter = null;
let capResult = null;

firstLetter = convertFirstToCap.charAt(0);
convertFirstToCap = convertFirstToCap.replace('r', '');
capResult = firstLetter.toUpperCase() + convertFirstToCap;
console.log(capResult);

// 5.
console.log('\n5. Write a program to print each character of the string "node" on a new line.');
let eachChar = 'node';
let firstChar = null;
let secondChar = null;
let thirdChar = null;
let lastChar = null;

firstChar = eachChar.charAt(0);
secondChar = eachChar.charAt(1);
thirdChar = eachChar.charAt(2);
lastChar = eachChar.charAt(3);
console.log(firstChar + '\n' + secondChar + '\n' + thirdChar + '\n' + lastChar);