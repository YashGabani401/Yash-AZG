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
        console.log('no, value is a NaN');
    }
}