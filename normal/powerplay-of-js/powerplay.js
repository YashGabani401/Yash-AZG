                                        // PowerPlay of JS
                    // Basic Loops / Number Printing
// 1.
console.log('01. Print numbers from 1 to 100 using a loop.');
for (let i = 1; i <= 100; i++) {
    console.log(i);
}

// 2.
console.log('\n02. Print numbers from 100 to 1 using a loop.');
for (let i = 100; i >= 1; i--) {
    console.log(i);
}

// 3.
console.log('\n03. Print the multiplication table of 5 using a loop.');
let table = 5;

for (let i = 1; i <= 10; i++) {
    console.log(`5 * ${i} = ${table * i}`);
}

// 4.
console.log('\n04. Print all odd numbers from 1 to 100.');
for (let i = 1; i <= 100; i++) {
    if (i % 2 !== 0) {
        console.log(i);
    }
}

// 5.
console.log('\n05. Print all even numbers from 1 to 100.');
for (let i = 1; i <= 100; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}

// 6.
console.log('\n06. Find the sum of numbers from 1 to 100.');
let sum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log(sum);