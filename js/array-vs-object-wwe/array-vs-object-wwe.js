                                        // ===== Array vs Object : WWE =====
// 1.
console.log('1. BASIC — Array of Objects');
let data = [
    { name: "Amit", age: 20 },
    { name: "Riya", age: 22 },
    { name: "Karan", age: 21 }
];

for (let arrVal of data) {
    if (typeof arrVal === 'object' && !Array.isArray(arrVal)) {
        for (let objVal in arrVal) {
            console.log(arrVal[objVal]);
        }
    } else if (Array.isArray(arrVal)) {
        for (let arrVal2 of arrVal) {
            console.log(arrVal2);
        }
    } else {
        console.log(arrVal);
    }
}

// 2.
console.log('\n2. BASIC — Object with Array');
let data2 = {
    name: "Rahul",
    skills: ["HTML", "CSS", "JavaScript"]
};

for (let objVal in data2) {
    if (typeof data2[objVal] === 'object' && !Array.isArray(data2[objVal])) {
        for (let objVal2 in data2[objVal]) {
            console.log(data2[objVal][objVal2]);
        }
    } else if (Array.isArray(data2[objVal])) {
        for (let arrVal of data2[objVal]) {
            console.log(arrVal);
        }
    } else {
        console.log(data2[objVal]);
    }
}

// 3.
console.log('\n3. BASIC — Array Inside Object');
let data3 = {
    name: "India",
    languages: ["Hindi", "English", "Gujarati", "Bengali"]
};

for (let objVal in data3) {
    if (typeof data3[objVal] === 'object' && !Array.isArray(data3[objVal])) {
        for (let objVal2 in data3[objVal]) {
            console.log(data3[objVal][objVal2]);
        }
    } else if (Array.isArray(data3[objVal])) {
        for (let arrVal of data3[objVal]) {
            console.log(arrVal);
        }
    } else {
        console.log(data3[objVal]);
    }
}

// 4.
console.log('\n4. MEDIUM — Array of Objects With Inner Arrays');
let data4 = [
    { name: "Aman", marks: [45, 50, 55] },
    { name: "Sneha", marks: [70, 75, 80] },
    { name: "Vikram", marks: [60, 62, 65] }
];

for (let arrVal of data4) {
    if (typeof arrVal === 'object' && !Array.isArray(arrVal)) {
        for (let objVal in arrVal) {
            if (Array.isArray(arrVal[objVal])) {
                for (let arrVal2 of arrVal[objVal]) {
                    console.log(arrVal2)
                }
            } else {
                console.log(arrVal[objVal]);
            }
        }
    } else if (Array.isArray(arrVal)) {
        for (let arrVal3 of arrVal) {
            console.log(arrVal3);
        }
    } else {
        console.log(arrVal);
    }
}

// 5.
console.log('\n5. MEDIUM — Object With Nested Object');
let data5 = {
    username: "dhruv101",
    email: "test@example.com",
    address: {
        city: "Ahmedabad",
        state: "Gujarat",
        pincode: 380001
    }
};

for (let objVal in data5) {
    if (typeof data5[objVal] === 'object' && !Array.isArray(data5[objVal])) {
        for (let objVal2 in data5[objVal]) {
            console.log(data5[objVal][objVal2]);
        }
    } else if (Array.isArray(data5[objVal])) {
        for (let arrVal of data5[objVal]) {
            console.log(arrVal);
        }
    } else {
        console.log(data5[objVal]);
    }
}

// 6.
console.log('\n6. MEDIUM — Array of Objects Containing Objects');
let data6 = [
    {
        name: "Rohan",
        department: { deptName: "Sales", floor: 2 }
    },
    {
        name: "Priya",
        department: { deptName: "HR", floor: 4 }
    }
];

for (let arrVal of data6) {
    if (typeof arrVal === 'object' && !Array.isArray(arrVal)) {
        for (let objVal in arrVal) {
            if (typeof arrVal[objVal] === 'object') {
                for (let objVal2 in arrVal[objVal]) {
                    console.log(arrVal[objVal][objVal2]);
                }
            } else {
                console.log(arrVal[objVal]);
            }
        }
    } else if (Array.isArray(arrVal)) {
        for (let arrVal2 of arrVal) {
            console.log(arrVal2);
        }
    } else {
        console.log(arrVal);
    }
}

// 7.
console.log('\n7. HARD — Nested Array → Object → Array');
let data7 = [
    {
        category: "Fiction",
        books: [
            { title: "Harry Potter" },
            { title: "Narnia" }
        ]
    },
    {
        category: "Science",
        books: [
            { title: "Brief History of Time" },
            { title: "Cosmos" }
        ]
    }
];

for (let arrVal of data7) {
    if (typeof arrVal === 'object' && !Array.isArray(arrVal)) {
        for (let objVal in arrVal) {
            if (Array.isArray(arrVal[objVal])) {
                for (let arrVal2 of arrVal[objVal]) {
                    for (let objVal2 in arrVal2) {
                        console.log(arrVal2[objVal2])
                    }
                }
            } else {
                console.log(arrVal[objVal]);
            }
        }
    } else if (Array.isArray(arrVal)) {
        for (let arrVal2 of arrVal) {
            console.log(arrVal2);
        }
    } else {
        console.log(arrVal);
    }
}

// 8.
console.log('\n8. HARD — Object → Array → Object → Array');
let data8 = {
    institute: "Add Zero Group",
    students: [
        {
            name: "Rakesh",
            courses: ["React", "Node", "MongoDB"]
        },
        {
            name: "Megha",
            courses: ["HTML", "CSS", "JavaScript"]
        }
    ]
};

for (let objVal in data8) {
    if (Array.isArray(data8[objVal])) {
        for (let arrVal of data8[objVal]) {
            if (!Array.isArray(arrVal)) {
                for (let objVal2 in arrVal) {
                    if (Array.isArray(arrVal[objVal2])) {
                        for (let arrVal2 of arrVal[objVal2]) {
                            console.log(arrVal2);
                        }
                    } else {
                        console.log(arrVal[objVal2]);
                    }
                }
            }
        }
    } else if (typeof data8[objVal] === 'object' && !Array.isArray(data8[objVal])) {
        for (let objVal3 in data8[objVal]) {
            console.log(data8[objVal][objVal3]);
        }
    } else {
        console.log(data8[objVal]);
    }
}

// 9.
console.log('\n9. VERY HARD — Deep Nested Structure');
let data9 = {
    company: "TechSoft",
    employees: [
        {
            name: "Anil",
            projects: [
                { id: 1, title: "E-Commerce App" },
                { id: 2, title: "CRM Dashboard" }
            ]
        },
        {
            name: "Reema",
            projects: [
                { id: 3, title: "School ERP" },
                { id: 4, title: "Portfolio Builder" }
            ]
        }
    ]
};

for (let objVal in data9) {
    if (Array.isArray(data9[objVal])) {
        for (let arrVal of data9[objVal]) {
            for (let objVal2 in arrVal) {
                if (Array.isArray(arrVal[objVal2])) {
                    for (let arrVal2 of arrVal[objVal2]) {
                        for (let objVal3 in arrVal2) {
                            console.log(arrVal2[objVal3])
                        }
                    }
                } else {
                    console.log(arrVal[objVal2]);
                }
            }
        }
    } else if (typeof data9[objVal] === 'object' && !Array.isArray(data9[objVal])) {
        for (let objVal3 in data9[objVal]) {
            console.log(data9[objVal][objVal3]);
        }
    } else {
        console.log(data9[objVal]);
    }
}

// 10.
console.log('\n10. VERY HARD — Multi-Level Mixed (Object + Array + Object + Array + Object)');
let data10 = {
    university: "Global University",
    departments: [
        {
            deptName: "Computer Science",
            teachers: [
                {
                    name: "Dr. Aman",
                    subjects: ["OS", "DBMS", "Networking"]
                },
                {
                    name: "Dr. Sara",
                    subjects: ["AI", "ML"]
                }
            ]
        },
        {
            deptName: "Mechanical",
            teachers: [
                {
                    name: "Mr. Raj",
                    subjects: ["Thermodynamics", "Fluid Mechanics"]
                }
            ]
        }
    ]
};

for (let objVal in data10) {
    if (Array.isArray(data10[objVal])) {
        for (let arrVal of data10[objVal]) {
            for (let objVal2 in arrVal) {
                if (Array.isArray(arrVal[objVal2])) {
                    for (let arrVal2 of arrVal[objVal2]) {
                        if (!Array.isArray(arrVal2)) {
                            for (let objVal3 in arrVal2) {
                                if (Array.isArray(arrVal2[objVal3])) {
                                    for (let arrVal3 of arrVal2[objVal3]) {
                                        console.log(arrVal3);
                                    }
                                } else {
                                    console.log(arrVal2[objVal3]);
                                }
                            }
                        } else {
                            console.log(arrVal2);
                        }
                    }
                } else {
                    console.log(arrVal[objVal2]);
                }
            }
        }
    } else if (typeof data10[objVal] === 'object' && !Array.isArray(data10[objVal])) {
        for (let objVal4 in data10[objVal]) {
            console.log(data10[objVal][objVal4]);
        }
    } else {
        console.log(data10[objVal]);
    }
}