                                        // ===== number wars =====
// 1.
console.log('1. Write a program to convert the string "10" into a number using Number() and print its type using typeof.');
let convertStrToNum = '10';

if (typeof convertStrToNum !== 'string' || convertStrToNum >= 'a' && convertStrToNum <= 'z' || convertStrToNum >= 'A' && convertStrToNum <= 'Z' || !convertStrToNum || convertStrToNum.trim() === '') {
    console.log('error: invalid value');
} else {
    convertStrToNum = Number(convertStrToNum);
    console.log('type of the string after converted: ' + typeof convertStrToNum);
}

// 2.
console.log('\n2. Write a program to convert the strings "25" and "75" into numbers and print their sum.');
let convertStrToNumAndSum = '25';
let convertStrToNumAndSum2 = '75';

if (typeof convertStrToNumAndSum !== 'string' || convertStrToNumAndSum >= 'a' && convertStrToNumAndSum <= 'z' || convertStrToNumAndSum >= 'A' && convertStrToNumAndSum <= 'Z' || !convertStrToNumAndSum || convertStrToNumAndSum.trim() === '' || typeof convertStrToNumAndSum2 !== 'string' || convertStrToNumAndSum2 >= 'a' && convertStrToNumAndSum2 <= 'z' || convertStrToNumAndSum2 >= 'A' && convertStrToNumAndSum2 <= 'Z' || !convertStrToNumAndSum2 || convertStrToNumAndSum2.trim() === '') {
    console.log('error: invalid value');
} else {
    convertStrToNumAndSum = Number(convertStrToNumAndSum);
    convertStrToNumAndSum2 = Number(convertStrToNumAndSum2);

    console.log('sum: ' + (convertStrToNumAndSum + convertStrToNumAndSum2));
}

// 3.
console.log('\n3. Write a program to convert the string "10.5" into an integer using parseInt().');
let convertStrToInt = '10.5';

if (typeof convertStrToInt !== 'string' || convertStrToInt >= 'a' && convertStrToInt <= 'z' || convertStrToInt >= 'A' && convertStrToInt <= 'Z'  || !convertStrToInt || convertStrToInt.trim() === '') {
    console.log('error: invalid value');
} else {
    convertStrToInt = parseInt(convertStrToInt);
    console.log('type of the string after converted: ' + typeof convertStrToInt + ', value: ' + convertStrToInt);
}

// 4.
console.log('\n4. Write a program to extract the number from the string "100px" using parseInt().');
let extractNumFromStr = '100px';

if (typeof extractNumFromStr !== 'string' || !extractNumFromStr || extractNumFromStr.trim() === '') {
    console.log('error: invalid value');
} else {
    extractNumFromStr = parseInt(extractNumFromStr);
    console.log('extracted number from the string: ' + extractNumFromStr);
}

// 5.
console.log('\n5. Write a program to convert the string "3.14" into a decimal number using parseFloat().');
let convertStrToDeci = '3.14';

if (typeof convertStrToDeci !== 'string' || convertStrToDeci >= 'a' && convertStrToDeci <= 'z' || convertStrToDeci >= 'A' && convertStrToDeci <= 'Z'  || !convertStrToDeci || convertStrToDeci.trim() === '') {
    console.log('error: invalid value');
} else {
    convertStrToDeci = parseFloat(convertStrToDeci);
    console.log('converted to decimal: ' + convertStrToDeci);
}

// 6.
console.log('\n6. Write a program to check whether the value "hello" is NaN using isNaN().');
let checkIsNaN = 'hello';

if (typeof checkIsNaN !== 'string' || !checkIsNaN || checkIsNaN.trim() === '') {
    console.log('error: invalid value');
} else {
    if (checkIsNaN = isNaN(checkIsNaN)) {
        console.log('yes, value is NaN');
    } else {
        console.log('no, value is a number');
    }
}

// 7.
console.log('\n7. Write a program to convert "abc" using Number() and print "Invalid number" if the result is NaN, otherwise "Valid number".');
let checkStrNumber = 'abc';

if (typeof checkStrNumber !== 'string' || !checkStrNumber || checkStrNumber.trim() === '') {
    console.log('error: invalid value');
} else {
    if (Number(checkStrNumber)) {
        console.log('Valid Number');
    } else {
        console.log('Invalid Number');
    }
}

// 8.
console.log('\n8. Write a program to check whether the result of 10/0 is a finite number using isFinite().');
let checkFiniteNum = 10/0;

if (typeof checkFiniteNum !== 'number') {
    console.log('error: invalid value');
} else {
    if (isFinite(checkFiniteNum)) {
        console.log("yes, it's a finite number");
    } else {
        console.log("no, it's not a finite number");
    }
}

// 9.
console.log('\n9. Write a program to convert the number 123 into a string using toString() and print its length.');
let convertNumToStr = 123;

if (typeof convertNumToStr !== 'number') {
    console.log('error: invalid value');
} else {
    convertNumToStr = convertNumToStr.toString();
    console.log('length: ' + convertNumToStr.length);
}

// 10.
console.log('\n10. Write a program to convert the number 255 into a binary string using toString(2).');
let convertNumToBinaryStr = 255;

if (typeof convertNumToBinaryStr !== 'number') {
    console.log('error: invalid value');
} else {
    convertNumToBinaryStr = convertNumToBinaryStr.toString(2);
    console.log('binary string: ' + convertNumToBinaryStr);
}

// 11.
console.log('\n11. Write a program to format the number 12.345 to 2 decimal places using toFixed().');
let formatNumToDeci = 12.345;

if (typeof formatNumToDeci !== 'number') {
    console.log('error: invalid value');
} else {
    formatNumToDeci = formatNumToDeci.toFixed(2);
    console.log(formatNumToDeci);
}

// 12.
console.log('\n12. Write a program to calculate the total price of 3 items costing 99.99 each and show the result with 2 decimal places.');
let calcPriceOfItem = 99.99;
let itemsCount = 3;
let totalPrice = null;

if (typeof calcPriceOfItem !== 'number' || typeof itemsCount !== 'number') {
    console.log('error: invalid value');
} else {
    totalPrice = calcPriceOfItem * itemsCount;
    console.log(totalPrice.toFixed(2));
}

// 13.
console.log('\n13. Write a program to round the numbers 4.6 and 4.4 to the nearest integer using Math.round().');
let roundNumToNearestInt = 4.6;
let roundNumToNearestInt2 = 4.4;

if (typeof roundNumToNearestInt !== 'number' || typeof roundNumToNearestInt2 !== 'number') {
    console.log('error: invalid value');
} else {
    let roundResult = Math.round(roundNumToNearestInt);
    let roundResult2 = Math.round(roundNumToNearestInt2);

    console.log(`nearest ronded numbers: ${roundNumToNearestInt}: ${roundResult}, ${roundNumToNearestInt2}: ${roundResult2}`);
}

// 14.
console.log('\n14. Write a program to round down the number 4.9 using Math.floor().');
let roundDownNum = 4.9;

if (typeof roundDownNum !== 'number') {
    console.log('error: invalid value');
} else {
    roundDownNum = Math.floor(roundDownNum);
    console.log('round down number: ' + roundDownNum);
}

// 15.
console.log('\n15. Write a program to round up the number 4.1 using Math.ceil().');
let roundUpNum = 4.1;

if (typeof roundUpNum !== 'number') {
    console.log('error: invalid value');
} else {
    roundUpNum = Math.ceil(roundUpNum);
    console.log('round up number: ' + roundUpNum);
}

// 16.
console.log('\n16. Write a program to find 2 raised to the power 3 using Math.pow().');
let findPow = 2;
let findPow2 = 3;
let resultPow = null;

if (typeof findPow !== 'number' || typeof findPow2 !== 'number') {
    console.log('error: invalid value');
} else {
    resultPow = Math.pow(findPow, findPow2);
    console.log(`${findPow} raised to the power ${findPow2} is: ${resultPow}`);
}