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
    console.log(Object.keys(scanRepeatedChar)[0]);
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
    console.log(Object.keys(originChar).join(''));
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
    console.log(mostFrequentChar);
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
    console.log(words.join(' '));
}

// 6.
// console.log('\n6. Check Anagram');
// let checkAnagram = 'listen';
// let checkAnagram2 = 'silenm';
// let finalAnagramChar = 0;
// let finalAnagramChar2 = 0;

// if (typeof checkAnagram !== 'string' || Number(checkAnagram) || !checkAnagram || checkAnagram.trim() === '' || typeof checkAnagram2 !== 'string' || Number(checkAnagram2) || !checkAnagram2 || checkAnagram2.trim() === '') {
//     console.log('error: invalid value');
// } else {
//     for (let i = 0; i < checkAnagram.length; i++) {
//         let char = checkAnagram.charAt(i);
//         if (checkAnagram2.includes(char)) {
//             finalAnagramChar += 1;
//         }
//     }
//     for (let j = 0; j < checkAnagram2.length; j++) {
//         let char = checkAnagram2.charAt(j);
//         if (checkAnagram.includes(char)) {
//             finalAnagramChar2 += 1;
//         }
//     }
//     if (finalAnagramChar === finalAnagramChar2) {
//         console.log('True');
//     }
// }