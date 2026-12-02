                                        // ===== String Wars =====
// 1.
console.log('1. Count frequency of each character');
let countFrequency = 'aabbc';
let a = 0;
let b = 0;
let c = 0;

if (typeof countFrequency !== 'string' || Number(countFrequency) || !countFrequency || countFrequency.trim() === '') {
    console.log('error: invalid value');
} else {
    for (let count of countFrequency) {
        if (count.includes('a')) {
            a += 1;
        } else if (count.includes('b')) {
            b += 1;
        } else if (count.includes('c')) {
            c += 1;
        } else {
            console.log('error: no characters found')
        }
    }
    console.log(`a: ${a}\nb: ${b}\nc: ${c}`);
}