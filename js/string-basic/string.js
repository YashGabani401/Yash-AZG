                                        // ===== JavaScript String =====
// 1.
console.log('1. Write a program to count the number of characters in the string "Hello World".');
let countLength = 'Hello World';

if (typeof countLength !== 'string' || Number(countLength)) {
    console.log('error: invalid value');
} else {
    console.log(countLength.length);
}

// 2.
console.log('\n2. Write a program to convert the string "Dhruvin" into uppercase and lowercase.');
let convertCase = 'Dhruvin';
if (typeof convertCase !== 'string' || Number(convertCase)) {
    console.log('error: invalid value');
} else {
    console.log(`uppercase: ${convertCase.toUpperCase()}\nlowercase: ${convertCase.toLowerCase()}`);
}

// 3.
console.log('\n3. Write a program to print the first and last character of the string "javascript".');
let stringChar = 'javascript';

if (typeof stringChar !== 'string' || Number(stringChar)) {
    console.log('error: invalid value');
} else {
    console.log(`first character: ${stringChar.charAt(0)}\nlast character: ${stringChar.charAt(9)}`);
}

// 4.
console.log('\n4. Write a program to capitalize only the first letter of the word "react".');
let convertFirstToCap = 'react';
let firstLetter = null;
let capResult = null;

if (typeof convertFirstToCap !== 'string' || Number(convertFirstToCap)) {
    console.log('error: invalid value');
} else {
    firstLetter = convertFirstToCap.charAt(0);
    convertFirstToCap = convertFirstToCap.replace('r', '');
    capResult = firstLetter.toUpperCase() + convertFirstToCap;
    console.log(capResult);
}

// 5.
console.log('\n5. Write a program to print each character of the string "node" on a new line.');
let eachChar = 'node';
let firstChar = null;
let secondChar = null;
let thirdChar = null;
let lastChar = null;

if (typeof eachChar !== 'string' || Number(eachChar)) {
    console.log('error: invalid value');
} else {
    firstChar = eachChar.charAt(0);
    secondChar = eachChar.charAt(1);
    thirdChar = eachChar.charAt(2);
    lastChar = eachChar.charAt(3);
    console.log(firstChar + '\n' + secondChar + '\n' + thirdChar + '\n' + lastChar);
}

// 6.
console.log('\n6. Write a program to find the first and last position of the character "a" in "banana".');
let getPosition = 'banana';
let firstPosition = null;
let lastPosition = null;

if (typeof getPosition !== 'string' || Number(getPosition)) {
    console.log('error: invalid value');
} else {
    firstPosition = getPosition.indexOf('a');
    lastPosition = getPosition.lastIndexOf('a');
    console.log(`first position of a: ${firstPosition}\nlast position of a: ${lastPosition}`);
}

// 7.
console.log('\n7. Write a program to check whether the string "I love MERN stack" contains the word "MERN".');
let doesContain = 'I love MERN stack';

if (typeof doesContain !== 'string' || Number(doesContain)) {
    console.log('error: invalid value');
} else {
    console.log(doesContain.includes('MERN'));
}

// 8.
console.log('\n8. Write a program to check whether the file name "resume.pdf" ends with ".pdf".');
let checkEnd = 'resume.pdf';

if (typeof checkEnd !== 'string' || Number(checkEnd)) {
    console.log('error: invalid value');
} else {
    console.log(checkEnd.endsWith('.pdf'));
}

// 9.
console.log('\n9. Write a program to check whether a URL starts with "https" and print "Secure URL" or "Not secure".');
let checkURL = 'https://notmybusinees.com';

if (typeof checkURL !== 'string' || Number(checkURL)) {
    console.log('error: invalid value');
} else {
    if (checkURL.startsWith('https')) {
        console.log('Secure URL');
    } else {
        console.log('Not secure');
    }
}

// 10.
console.log('\n10. Write a program to check whether the character "z" exists in "hello" and print its position if found, otherwise print "Character not found".');
let checkExist = 'hello';

if (typeof checkExist !== 'string' || Number(checkExist)) {
    console.log('error: invalid value');
} else {
    let zCheck = checkExist.includes('z');
    if (zCheck === true) {
        console.log(`position of z: ${checkExist.indexOf('z')}`);
    } else {
        console.log('character not found');
    }
}

// 11.
console.log('\n11. Write a program to get the first 3 characters of the string "programming" using slice() and substring().');
let getFIrst3Char = 'programming';

if (typeof getFIrst3Char !== 'string' || Number(getFIrst3Char)) {
    console.log('error: invalid value');
} else {
    console.log(`first 3 characters of ${getFIrst3Char} with slice: ${getFIrst3Char.slice(0, 3)}`);
    console.log(`first 3 characters of ${getFIrst3Char} with substring: ${getFIrst3Char.substring(0, 3)}`);
}

// 12.
console.log('\n12. Write a program to get the last 3 characters of the string "programming" using a negative index.');
let getLast3Char = 'programming';

if (typeof getLast3Char !== 'string' || Number(getLast3Char)) {
    console.log('error: invalid value');
} else {
    console.log(`last 3 characters of ${getLast3Char}: ${getLast3Char.slice(-3)}`);
}

// 13.
console.log('\n13. Write a program to extract the username from the email "dhruvin@gmail.com".');
let extractUsername = 'dhruvin@gmail.com';

if (typeof extractUsername !== 'string' || Number(extractUsername)) {
    console.log('error: invalid value');
} else {
    console.log(`username: ${extractUsername.replace('@gmail.com', '')}`);
}

// 14.
console.log('\n14. Write a program to extract the domain name from the email "dhruvin@gmail.com".');
let extractDomain = 'dhruvin@gmail.com';

if (typeof extractDomain !== 'string' || Number(extractDomain)) {
    console.log('error: invalid value');
} else {
    console.log(`domain name: ${extractDomain.replace('dhruvin@', '')}`);
}

// 15.
console.log('\n15. Write a program to extract the word "Script" from the string "JavaScript" using substr().');
let extractScript = 'JavaScript';

if (typeof extractScript !== 'string' || Number(extractScript)) {
    console.log('error: invalid value');
} else {
    console.log('extracted word: ' + extractScript.substring(4, 10));
}

// 16.
console.log('\n16. Write a program to count the number of words in the sentence "I am learning JavaScript".');
let countWord = 'I am learning JavaScript';

if (typeof countWord !== 'string' || Number(countWord)) {
    console.log('error: invalid value');
} else {
    countWord = countWord.replaceAll(' ', ',');
    countWord = countWord.split(',');
    countWord = countWord.indexOf('JavaScript');
    console.log(`number of words: ${countWord + 1}`);
}

// 17.
console.log('\n17. Write a program to reverse the string "hello".');
let getReversed = 'hello';

if (typeof getReversed !== 'string' || Number(getReversed)) {
    console.log('error: invalid value');
} else {
    let charLast = getReversed.charAt(4);
    let charFourth = getReversed.charAt(3);
    let charThird = getReversed.charAt(2);
    let charSecond = getReversed.charAt(1);
    let charFirst = getReversed.charAt(0);
    
    console.log('reversed string: ' + charLast + charFourth + charThird + charSecond + charFirst);
}

// 18.
console.log('\n18. Write a program to check whether the string "madam" is a palindrome.');
let checkPalindrome = 'madam';

if (typeof checkPalindrome !== 'string' || Number(checkPalindrome)) {
    console.log('error: invalid value');
} else {
    let lastPalindrome = checkPalindrome.charAt(4);
    let fourthPalindrome = checkPalindrome.charAt(3);
    let thirdPalindrome = checkPalindrome.charAt(2);
    let secondPalindrome = checkPalindrome.charAt(1);
    let firstPalindrome = checkPalindrome.charAt(0);
    
    let finalPalindrome = lastPalindrome + fourthPalindrome + thirdPalindrome + secondPalindrome + firstPalindrome;
    
    if (finalPalindrome === checkPalindrome) {
        console.log(`yes, ${checkPalindrome} is a palindrome string`);
    } else {
        console.log(`no, ${checkPalindrome} is not a palindrome string`);
    }
}

// 19.
console.log('\n19. Write a program to replace only the first "apple" and then all "apple" words with "mango" in the string "I like apple, apple is tasty".');
let replaceApple = 'I like apple, apple is tasty';

if (typeof replaceApple !== 'string' || Number(replaceApple)) {
    console.log('error: invalid value');
} else {
    replaceApple = replaceApple.replace('apple', 'mango');
    console.log(replaceApple);
    
    replaceApple = replaceApple.replaceAll('apple', 'mango');
    console.log(replaceApple);
}

// 20.
console.log('\n20. Write a program to remove the extra spaces from the input " dhruvin " and print its length before and after cleaning.');
let removeSpace = ' dhruvin ';

if (typeof removeSpace !== 'string' || Number(removeSpace)) {
    console.log('error: invalid value');
} else {
    console.log('length before: ' + removeSpace.length);
    removeSpace = removeSpace.trim();
    console.log('length after: ' + removeSpace.length);
}

// 21.
console.log('\n21. Write a program to convert the roll number "7" into "007".');
let convertRoll = '7';

if (typeof convertRoll !== 'string') {
    console.log('error: invalid value');
} else {
    console.log(convertRoll.padStart(3, '0'));
}

// 22.
console.log('\n22. Write a program to mask the card number "1234567812345678" so that only the last 4 digits are visible.');
let maskNumber = '1234567812345678';

if (typeof maskNumber !== 'string') {
    console.log('error: invalid value');
} else {
    maskNumber = maskNumber.replace('123456781234', '');
    maskNumber = maskNumber.padStart(16, 'x');
    console.log('masked number: ' + maskNumber);
}

// 23.
console.log('\n23. Write a program to print a star pattern of 5 rows (1 star in the first row, 2 in the second, and so on).');
let starPattern = '';

if (typeof starPattern !== 'string' || Number(starPattern)) {
    console.log('error: invalid value');
} else {
    for (let i = 1; i <= 5; i++) {
        starPattern += '*'.repeat(i) + '\n';
    }
    console.log(starPattern.trim());
}

// 24.
console.log('\n24. Write a program to count the number of vowels in the string "Hello World".');
let countVowels = 'Hello World';
let vowels = 'aeiouAEIOU';
let totalVowels = 0;

if (typeof countVowels !== 'string' || Number(countVowels)) {
    console.log('error: invalid value');
} else {
    for (let char of countVowels) {
        if (vowels.includes(char)) {
            totalVowels++;
        }
    }
    console.log('total vowels: ' + totalVowels);
}

// 25.
console.log('\n25. Write a program to convert the sentence " learning mern stack is fun " into Title Case (trim extra spaces first).');
let convertToTitalCase = ' learning mern stack is fun ';
let caseResult = [];

if (typeof convertToTitalCase !== 'string' || Number(convertToTitalCase)) {
    console.log('error: invalid value');
} else {
    convertToTitalCase = convertToTitalCase.trim();
    convertToTitalCase = convertToTitalCase.replaceAll(' ', ',');
    convertToTitalCase = convertToTitalCase.split(',');
    
    for (let char of convertToTitalCase) {
        let firstChar = char.charAt(0);
        let upperChar = firstChar.toUpperCase();
        char = char.replace(firstChar, upperChar);
        caseResult.push(char);
    }
    caseResult = caseResult.join(' ');
    console.log(caseResult);
}

// 26.
console.log('\n26. Write a program to print the items ["Apple", "Banana", "Kiwi"] and their prices [100, 50, 200] in aligned columns using padEnd().');
let items = ['Apple', 'Banana', 'Kiwi'];
let prices = ['100', '50', '200'];

if (typeof items !== 'object' || Number(items)) {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < items.length; i++) {
        console.log(items[i].padEnd(10) + prices[i].padEnd(10));
    }
}