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