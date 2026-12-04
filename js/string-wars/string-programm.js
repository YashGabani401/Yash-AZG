                                        // ===== String Wars =====
// 1.
console.log('1. Count frequency of each character');
let countFrequency = 'aabbc';
let scanChar = {};

if (typeof countFrequency !== 'string' || Number(countFrequency) || !countFrequency || countFrequency.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < countFrequency.length; i++) {
        let char = countFrequency[i];
        if (scanChar[char]) {
            scanChar[char] += 1;
        } else {
            scanChar[char] = 1;
        }
    }
    console.log(scanChar);
}

// 2.
console.log('\n2. First non-repeating character');
let checkNonRepeatedChar = 'aabbcd';
let scanRepeatedChar = {};

if (typeof checkNonRepeatedChar !== 'string' || Number(checkNonRepeatedChar) || !checkNonRepeatedChar || checkNonRepeatedChar.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < checkNonRepeatedChar.length; i++) {
        let char = checkNonRepeatedChar[i];
        if (scanRepeatedChar[char]) {
            delete scanRepeatedChar[char];
        } else {
            scanRepeatedChar[char] = 1;
        }
    }
    console.log('first non-repeating character is: ' + Object.keys(scanRepeatedChar)[0]);
}

// 3.
console.log('\n3. Remove duplicate characters');
let removeDuplicateChar = 'aabbcc';
let originChar = {};

if (typeof removeDuplicateChar !== 'string' || Number(removeDuplicateChar) || !removeDuplicateChar || removeDuplicateChar.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < removeDuplicateChar.length; i++) {
        let char = removeDuplicateChar[i];
        if (originChar[char]) {
            originChar[char] += 1;
        } else {
            originChar[char] = 1;
        }
    }
    console.log('duplicate characters is: ' + Object.keys(originChar).join(''));
}

// 4.
console.log('\n4. Most frequent character');
let checkMostFrequentChar = 'aaabbcccc';
let frequentChar = {};
let maxCount = 0;
let mostFrequentChar = null;

if (typeof checkMostFrequentChar !== 'string' || Number(checkMostFrequentChar) || !checkMostFrequentChar || checkMostFrequentChar.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < checkMostFrequentChar.length; i++) {
        let char = checkMostFrequentChar[i];
        if (frequentChar[char]) {
            frequentChar[char] += 1;
        } else {
            frequentChar[char] = 1;
        }
}
    for (let [char, count] of Object.entries(frequentChar)) {
        if (count > maxCount) {
            maxCount = count;
            mostFrequentChar = char;
        }
    }
    console.log('most frequent character is: ' + mostFrequentChar);
}

// 5.
console.log('\n5. Reverse each word');
let reverseWord = 'hello world';

if (typeof reverseWord !== 'string' || Number(reverseWord) || !reverseWord || reverseWord.trim() === '') {
    console.log('error: invalid value');
} else {
    let words = reverseWord.split(' ');
    for (i = 0; i < words.length; i++) {
        let currentWord = words[i];
        let reversedChars = '';
        for (let char = currentWord.length-1; char >= 0; char--) {
            reversedChars += currentWord[char];
        }
        words[i] = reversedChars;
    }
    console.log('reversed word: ' + words.join(' '));
}

// 6.
console.log('\n6. Check Anagram');
let checkAnagram = 'listen';
let checkAnagram2 = 'silent';

if (typeof checkAnagram !== 'string' || Number(checkAnagram) || !checkAnagram || checkAnagram.trim() === '' || typeof checkAnagram2 !== 'string' || Number(checkAnagram2) || !checkAnagram2 || checkAnagram2.trim() === '') {
    console.log('error: invalid value');
} else {
    checkAnagram = checkAnagram.toLowerCase().split('').sort().join('');
    checkAnagram2 = checkAnagram2.toLowerCase().split('').sort().join('');
    
    if (checkAnagram === checkAnagram2) {
        console.log("true, it's a anagram word");
    } else {
        console.log("false, it's not a anagram word");
    }
}

// 7.
console.log('\n7. Palindrome');
let checkPalindrome = 'nurses run';
let reversedPalindrome = '';

if (typeof checkPalindrome !== 'string' || Number(checkPalindrome) || !checkPalindrome || checkPalindrome.trim() === '') {
    console.log('error: invalid value');
} else {
    checkPalindrome = checkPalindrome.toLowerCase().replaceAll(' ', '');
    for (let i = checkPalindrome.length; i >= 0; i--) {
        let char = checkPalindrome.charAt(i);
        reversedPalindrome += char;
    }
    
    if (checkPalindrome === reversedPalindrome) {
        console.log("true, it's a palindrome word");
    } else {
        console.log("false, it'not a palindrome word");
    }
}

// 8.
console.log('\n8. Count character types');
let countCharTypes = 'Abc@123';
let upper = 0;
let lower = 0;
let digit = 0;
let special = 0;
let spaces = 0;

if (typeof countCharTypes !== 'string' || Number(countCharTypes) || !countCharTypes || countCharTypes.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < countCharTypes.length; i++) {
        let char = countCharTypes.charAt(i);
        if (char >= 'A' && char <= 'Z') {
            upper++;
        } else if (char >= 'a' && char <= 'z') {
            lower++;
        } else if (char >= '0' && char <= '9') {
            digit++;
        } else if (char === ' ') {
            spaces++;
        } else {
            special++;
        }
    }
    console.log('upper: '  + upper + ', lower: ' + lower + ', digit: ' + digit + ', special: ' + special + ', spaces: ' + spaces);
}

// 9.
console.log('\n9. Swap case');
let swapCase = 'AbC';
let finalSwap = '';

if (typeof swapCase !== 'string' || Number(swapCase) || !swapCase || swapCase.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < swapCase.length; i++) {
        let char = swapCase.charAt(i);
        if (char >= 'a' && char <= 'z') {
            char = char.toUpperCase();
        } else if (char >= 'A' && char <= 'Z') {
            char = char.toLowerCase();
        }
        finalSwap += char;
    }
    console.log('swaped case: ' + finalSwap);
}

// 10.
console.log('\n10. String Compression');
let stringCompression = 'aaabb';
let copyCompression = '';
let count = 1;

if (typeof stringCompression !== 'string' || Number(stringCompression) || !stringCompression || stringCompression.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < stringCompression.length; i++) {
        if (stringCompression[i] === stringCompression[i + 1]) {
            count++;
        } else {
            copyCompression += stringCompression[i] + count;
            count = 1;
        }
    }
    console.log('string compression: ' + copyCompression);
}

// 11.
console.log('\n11. Remove duplicate words');
let removeDuplicateWords = 'hello hello world';
let cleanWords = '';

if (typeof removeDuplicateWords !== 'string' || Number(removeDuplicateWords) || !removeDuplicateWords || removeDuplicateWords.trim() === '') {
    console.log('error: invalid value');
} else {
    removeDuplicateWords = removeDuplicateWords.split(' ');
    for (let i = 0; i < removeDuplicateWords.length; i++) {
        let words = removeDuplicateWords[i];
        if (!cleanWords.includes(words)) {
            cleanWords += ' ' + words;
        }
    }
    console.log('non-duplicated words: ' + cleanWords.trim());
}

// 12.
console.log('\n12. Word frequency');
let wordFrequency = 'hi hi hello';
let wordFrequencyCount = {};

if (typeof wordFrequency !== 'string' || Number(wordFrequency) || !wordFrequency || wordFrequency.trim() === '') {
    console.log('error: invalid value');
} else {
    wordFrequency = wordFrequency.split(' ');
    for (let i = 0; i < wordFrequency.length; i++) {
        let word = wordFrequency[i];
        if (wordFrequencyCount[word]) {
            wordFrequencyCount[word] += 1;
        } else {
            wordFrequencyCount[word] = 1;
        }
    }
    console.log(wordFrequencyCount);
}

// 13.
console.log('\n13. Longest word');
let longestWord = 'i love coding';
let wordLength = {};
let maxWordLengthCount = 0;

if (typeof longestWord !== 'string' || Number(longestWord) || !longestWord || longestWord.trim() === '') {
    console.log('error: invalid value');
} else {
    longestWord = longestWord.split(' ');
    for (let i = 0; i < longestWord.length; i++) {
        let word = longestWord[i];
        if (wordLength[word]) {
            wordLength[word] += word.length;
        } else {
            wordLength[word] = word.length;
        }
    }

    for (let [char, count] of Object.entries(wordLength)) {
        if (count > maxWordLengthCount) {
            wordLength = char;
        }
    }
    console.log('longest word: ' + wordLength);
}

// 14.
console.log('\n14. Shortest word');
let shortestWord = 'i love coding';

if (typeof shortestWord !== 'string' || Number(shortestWord) || !shortestWord || shortestWord.trim() === '') {
    console.log('error: invalid value');
} else {
    let words = shortestWord.split(' ');
    let shortest = words[0];

    for (let i = 1; i < words.length; i++) {
        if (words[i].length < shortest.length) {
            shortest = words[i];
        }
    }
    console.log('shortes word: ' + shortest);
}

// 15.
console.log('\n15. Only digits check');
let onlyDigits = '12345';

if (typeof onlyDigits !== 'string' || Number(onlyDigits) || !onlyDigits || onlyDigits.trim() === '') {
    console.log('true, contains digits');
} else {
    console.log('false, does not contains digits')
}

// 16.
console.log('\n16. Only alphabets check');
let onlyAlphabets = 'abcXYZ';

if (typeof onlyAlphabets !== 'string' || Number(onlyAlphabets) || !onlyAlphabets || onlyAlphabets.trim() === '') {
    console.log('false, does not contains alphabets');
} else {
    console.log('true, contains alphabets');
}

// 17.
console.log('\n17. Camel case');
let convertcamelCase = 'hello world';
let finalCamelCase = '';

if (typeof convertcamelCase !== 'string' || Number(convertcamelCase) || !convertcamelCase || convertcamelCase.trim() === '') {
    console.log('error: invalid value');
} else {
    let words = convertcamelCase.split(' ');
    let finalCamelCase = words[0];

    for (let i = 1; i < words.length; i++) {
        let word = words[i];
        let firstChar = word.charAt(0).toUpperCase();
        finalCamelCase += word.replace(word.charAt(0), firstChar);
    }
    console.log('camel case: ' + finalCamelCase);
}

// 18.
console.log('\n18. Snake case');
let snakeCase = 'hello world';

if (typeof snakeCase !== 'string' || Number(snakeCase) || !snakeCase || snakeCase.trim() === '') {
    console.log('error: invalid value');
} else {
    console.log('snake case: ' + snakeCase.replaceAll(' ', '_'));
}

// 19.
console.log('\n19. Remove special characters');
let removeSpecialChar = 'a@b#1';
let noSpecialChar = '';

if (typeof removeSpecialChar !== 'string' || Number(removeSpecialChar) || !removeSpecialChar || removeSpecialChar.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < removeSpecialChar.length; i++) {
        let char = removeSpecialChar.charAt(i);
        if (char >= 'a' && char <= 'z' || char >= 'A' && char <= 'Z' || char >= '0' && char <= '9' || char.trim() === ' ') {
            noSpecialChar += char;
        }
    }
    console.log(noSpecialChar);
}

// 20.
console.log('\n20. String compression advanced');
let stringCompressionAdv = 'aaabbc';
let copyCompression2 = '';
let count2 = 1;

if (typeof stringCompressionAdv !== 'string' || Number(stringCompressionAdv) || !stringCompressionAdv || stringCompressionAdv.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let i = 0; i < stringCompressionAdv.length; i++) {
        if (stringCompressionAdv[i] === stringCompressionAdv[i + 1]) {
            count2++;
        } else {
            copyCompression2 += stringCompressionAdv[i] + count2;
            count2 = 1;
        }
    }
    console.log('string compression advanced: ' + copyCompression2);
}