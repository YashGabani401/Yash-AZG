                                        // ===== Array vs Object : WWE =====
// 1.
console.log('1. BASIC — Array of Objects');
let data = [
    { name: "Amit", age: 20 },
    { name: "Riya", age: 22 },
    { name: "Karan", age: 21 }
];

for (let arrVal of data) {
    for (let objVal in arrVal) {
        console.log(arrVal[objVal]);
    }
}