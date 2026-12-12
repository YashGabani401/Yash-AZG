                                        // ===== Array Ka Aura =====
// 1.
console.log('1.Print all elements of an array.');
const prtAllEle = [1, 'hello world', true, 2, 'bye world', false, null, '12.07'];

prtAllEle.forEach(i => console.log('-> ' + i));

// 2.
console.log('\n2. Find the sum of all elements in an array.');
const findSum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

console.log('sum of all elements: ' + findSum.reduce((a, b) => a + b));

// 3.
console.log('\n3. Calculate the average of array elements.');
const calcAvg = [5, 10, 15, 20, 25];

let calcAvgsum = calcAvg.reduce((a, b) => a + b);
console.log('average of elements: ' + calcAvgsum / calcAvg.length);

// 4.
console.log('\n4. Find the largest element in an array.');
const findLg = [100, 50, 10000, 5000, 0.1];

let ascendingOrder = findLg.sort((a, b) => a - b);
console.log('largest element: ' + ascendingOrder[ascendingOrder.length-1]);

// 5.
console.log('\n5. Find the smallest element in an array.');
const findSm = [100, 50, 10000, 5000, 0.1];

let descendingOrder = findSm.sort((a, b) => a + b);
console.log('smallest element: ' + descendingOrder[descendingOrder.length-1]);

// 6.
console.log('\n6. Count total even and odd numbers in an array.');
const countTotalEvenOdd = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let totalOdd = countTotalEvenOdd.filter((i) => i % 2 !== 0).length;
let totalEven = countTotalEvenOdd.filter((i) => i % 2 === 0).length;
console.log(`Total Odd: ${totalOdd}\nTotal Even: ${totalEven}`);

// 7.
console.log('\n7. Search an element in an array and return its index.');
const searchEle = ['hello world', 'bye world', 'good morning world', 'good afternoon world', 'good night world'];

let searchEleIndex = searchEle.findIndex(i => i === 'good night world');
console.log('element: good night world, index: ' + searchEleIndex);

// 8.
console.log('\n8. Reverse an array but without using default method');
const reverseArray = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];

let reversedArray = [];
for (let i = reverseArray.length-1; i >= 0; i--) {
    reversedArray.push(reverseArray[i]);
}
console.log(reversedArray);

// 9.
console.log('\n9. Copy all elements from one array to another.');
const originalArray = [10, 20, 30, 40, 50];

let copiedArray = Object.assign([], originalArray);
console.log(copiedArray);

// 10.
console.log('\n10. Count the frequency of a specific element.');
const countFrequency = [1, 1, 10, 20, 50, 15, 15, 0, 0, 10, 40, 20];
const totalFrequencyCount = {};

for (let i = 0; i < countFrequency.length; i++) {
    let ele = countFrequency[i];
    if (totalFrequencyCount[ele]) {
        totalFrequencyCount[ele] += 1;
    } else {
        totalFrequencyCount[ele] = 1;
    }
}
console.log(Object.entries(totalFrequencyCount)[0]);

// 11.
console.log('\n11. Sort array in ascending order.');
const ascendingSort = [50, 1, 40, 2, 30, 3, 20, 4, 10, 5];

console.log(ascendingSort.sort((a, b) => a - b));

// 12.
console.log('\n12. Sort array in descending order.');
const descendingSort = [50, 1, 40, 2, 30, 3, 20, 4, 10, 5];

console.log(descendingSort.sort((a, b) => b - a));

// 13.
console.log('\n13. Find the second largest element.');
const findSecLg = [1, 5, 100, 50, 20];

let findAscending = findSecLg.sort((a, b) => a - b);
console.log('second largest element: ' + findAscending[findAscending.length-2]);

// 14.
console.log('\n14. Remove duplicate elements from an array.');
const removeDuplicates = [true, false, null, 1, 'hello world', '2', '3.5', true, false, null, 1, 'hello world', '2', '3.5'];
let cleanedDuplicates = [];

for (ele of removeDuplicates) {
    if (!cleanedDuplicates.includes(ele)) {
        cleanedDuplicates.push(ele);
    }
}
console.log(cleanedDuplicates);

// 15.
console.log('\n15. Merge two arrays into one array.');
const toMergeArr1 = [10, 20, 30, 40, 50];
const toMergeArr2 = [1, 2, 3, 4, 5];

const mergedArr = [...toMergeArr1, ...toMergeArr2];
console.log(mergedArr);

// 16.
console.log('\n16. Insert an element at a specific index.');
const insertEle = ['hello world', 'bye world'];

const addingEle = insertEle[3] = 'good night world';
console.log(insertEle);

// 17.
console.log('\n17. Delete an element from a specific index.');
const deleteEle = ['hello world', 'bye world'];

const removingEle = delete deleteEle[0];
console.log(deleteEle);

// 18.
console.log('\n18. Find all prime numbers in an array.');
const findAllPrimeNum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

const primeNum = findAllPrimeNum.filter(prime => {
    if (prime % 1 !== 0 || prime <= 1) return false;
    
    for (let i = 2; i < prime; i++) {
        if (prime % i === 0) return false;
    }
    return true;
});
console.log(primeNum);

// 19.
console.log('\n19. Separate even and odd numbers into different arrays.');
const seperateEvenOdd = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const oddNum = [];
const evenNum = [];

for (oddEven of seperateEvenOdd) {
    if (oddEven % 2 === 0) {
        evenNum.push(oddEven);
    } else {
        oddNum.push(oddEven);
    }
}
console.log(`Odd Numbers: ${oddNum}\nEven Numbers: ${evenNum}`);

// 20.
console.log('\n20. Rotate array left by one position.');
const rotateArrLeft = [10, 20, 30, 40];

let firstEle = rotateArrLeft.slice(0, 1);
rotateArrLeft.shift();
const finalRotate = [...rotateArrLeft, ...firstEle];
console.log(finalRotate);

// 21.
console.log('\n21. Rotate array right by one position.');
const rotateArrRight = [10, 20, 30, 40];

let lastEle = rotateArrRight.pop();
const finalRotate2 = [lastEle, ...rotateArrRight];
console.log(finalRotate2);

// 22.
console.log('\n22. Check if an array is a palindrome.');
const checkPalindrome = [10, 2, 10];

const reversedArr = [...checkPalindrome].reverse().toString();
const clonePalindrome = checkPalindrome.toString();

if (reversedArr === clonePalindrome) {
    console.log("yes, this array contains palindrome numbers");
} else {
    console.log("no, this array doesn't contains palindrome numbers");
}

// 23.
console.log('\n23. Move all zero elements to the end of array.');
const moveZeroEle = [1, 0, 0, 2, 3, 4];

let zeroEle = moveZeroEle.filter(i => i === 0);
let noZeroEle = moveZeroEle.filter(i => i !== 0);
let finalEle = [...noZeroEle, ...zeroEle];
console.log(finalEle);

// 24.
console.log('\n24. Find pair of elements whose sum equals a given number.');
const findSumEqualEle = [1, 5, 10, 15, 6, 20, 25, 30];
let inputNum = 25;

console.log('input number: ' + inputNum);

for (let i = 0; i < findSumEqualEle.length; i++) {
    let ele1 = findSumEqualEle[i];
    for (let j = i + 1; j < findSumEqualEle.length; j++) {
        let ele2 = findSumEqualEle[j];
        if (ele1 + ele2 === inputNum) {
            console.log(`pair of element: ${ele1} & ${ele2}`);
        }
    }
}

// 25.
console.log('\n25. Find the element with the highest frequency in array.');
const findHighFreqEle = [5, 1, 10, 1, 15, 50, 1, 10, 1];
const freqCount = {};

for (let ele of findHighFreqEle) {
    if (freqCount[ele]) {
        freqCount[ele] += 1;
    } else {
        freqCount[ele] = 1;
    }
}
console.log('highest frequency element: ' + Object.keys(freqCount)[0]);