                                        // ===== Array Ka Aura =====
// 1.
console.log('1.Print all elements of an array.');
const prtAllEle = [1, 'hello world', true, 2, 'bye world', false, null, '12.07'];

prtAllEle.forEach(i => console.log('-> ' + i));

// 2.
console.log('\nFind the sum of all elements in an array.');
const findSum = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

console.log(findSum.reduce((a, b) => a + b));

// 3.
console.log('\nCalculate the average of array elements.');
const calcAvg = [5, 10, 15, 20, 25];

let calcAvgsum = calcAvg.reduce((a, b) => a + b);
console.log(calcAvgsum / calcAvg.length);

// 4.
console.log('\nFind the largest element in an array.');
const findLg = [100, 50, 10000, 5000, 0.1];

let ascendingOrder = findLg.sort((a, b) => a - b);
console.log(ascendingOrder[ascendingOrder.length-1]);

// 5.
console.log('\nFind the smallest element in an array.');
const findSm = [100, 50, 10000, 5000, 0.1];

let descendingOrder = findSm.sort((a, b) => a + b);
console.log(descendingOrder[descendingOrder.length-1]);

// 6.
console.log('\nCount total even and odd numbers in an array.');
const countTotalEvenOdd = [1, 2, 3, 4, 5, 6, 7, 8, 9];

let totalOdd = countTotalEvenOdd.filter((i) => i % 2 !== 0).length;
let totalEven = countTotalEvenOdd.filter((i) => i % 2 === 0).length;
console.log(`Total Odd: ${totalOdd}\nTotal Even: ${totalEven}`);

// 7.
console.log('\nSearch an element in an array and return its index.');
const searchEle = ['hello world', 'bye world', 'good morning world', 'good afternoon world', 'good night world'];

let searchEleIndex = searchEle.findIndex(i => i === 'good night world');
console.log(searchEleIndex);

// 8.
console.log('\nReverse an array but without using default method');
const reverseArray = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];

let reversedArray = [];
for (let i = reverseArray.length-1; i >= 0; i--) {
    reversedArray.push(reverseArray[i]);
}
console.log(reversedArray);

// 9.
console.log('\nCopy all elements from one array to another.');
const originalArray = [10, 20, 30, 40, 50];

let copiedArray = Object.assign([], originalArray);
console.log(copiedArray);