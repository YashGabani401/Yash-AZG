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

// 6.
console.log('\n6. Write a program to find the first and last position of the character "a" in "banana".');
let getPosition = 'banana';
let firstPosition = null;
let lastPosition = null;

firstPosition = getPosition.indexOf('a');
lastPosition = getPosition.lastIndexOf('a');
console.log(`first position of a: ${firstPosition}\nlast position of a: ${lastPosition}`);

// 7.
console.log('\n7. Write a program to check whether the string "I love MERN stack" contains the word "MERN".');
let doesContain = 'I love MERN stack';

console.log(doesContain.includes('MERN'));

// 8.
console.log('\n8. Write a program to check whether the file name "resume.pdf" ends with ".pdf".');
let checkEnd = 'resume.pdf';

console.log(checkEnd.endsWith('.pdf'));

// 9.
console.log('\n9. Write a program to check whether a URL starts with "https" and print "Secure URL" or "Not secure".');
let checkURL = 'https://notmybusinees.com';

if (checkURL.startsWith('https')) {
    console.log('Secure URL');
} else {
    console.log('Not secure');
}

// 10.
console.log('\n10. Write a program to check whether the character "z" exists in "hello" and print its position if found, otherwise print "Character not found".');
let checkExist = 'hello';
let zCheck = checkExist.includes('z');

if (zCheck === true) {
    console.log(checkExist.indexOf('z'));
} else {
    console.log('character not found');
}

// 11.
console.log('\n11. Write a program to get the first 3 characters of the string "programming" using slice() and substring().');
let getFIrst3Char = 'programming';

console.log(getFIrst3Char.substring(0, 3));

// 12.
console.log('\n12. Write a program to get the last 3 characters of the string "programming" using a negative index.');
let getLast3Char = 'programming';

console.log(getLast3Char.slice(-3));

// 13.
console.log('\n13. Write a program to extract the username from the email "dhruvin@gmail.com".');
let extractUsername = 'dhruvin@gmail.com';

console.log(extractUsername.replace('@gmail.com', ''));

// 14.
console.log('\n14. Write a program to extract the domain name from the email "dhruvin@gmail.com".');
let extractDomain = 'dhruvin@gmail.com';

console.log(extractDomain.replace('dhruvin@', ''));

// 15.
console.log('\n15. Write a program to extract the word "Script" from the string "JavaScript" using substr().');
let extractScript = 'JavaScript';

console.log(extractScript.substring(4, 10));