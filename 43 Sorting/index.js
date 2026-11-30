// sort() = method used to sort elements of an array in place.
//          sorts element as strings in lexicographic order, not alphabetical
//          lexicographic = (alphabet + numbers + symbol) as strings

//let fruits = ["apple", "orange", "banana", "coconut", "pineapple"];

//fruits.sort();

//console.log(fruits); // ['apple', 'banana', 'coconut', 'orange', 'pineapple']


// TASK: Array of objects containing student information

const students = [
    { name: "Tahsin", age: 22, department: "CSE", cgpa: 3.75, credits: 90 },
    { name: "Rahim", age: 23, department: "EEE", cgpa: 3.50, credits: 100 },
    { name: "Karim", age: 21, department: "CSE", cgpa: 3.90, credits: 85 },
    { name: "Sakib", age: 22, department: "BBA", cgpa: 3.60, credits: 110 },
    { name: "Nabil", age: 24, department: "CSE", cgpa: 3.85, credits: 95 },
    { name: "Fahim", age: 21, department: "EEE", cgpa: 3.90, credits: 90 },
    { name: "Rafi", age: 23, department: "CSE", cgpa: 3.50, credits: 105 }
];


// TASK 1: Sort students by CGPA (Descending)
// Highest CGPA to lowest CGPA

// Spread operator[...] creates a copy of the original array
// sort() arranges students based on their CGPA
const descending = [...students].sort((a, b) => b.cgpa - a.cgpa);


// TASK 2: Sort students by CGPA (Ascending)
// Lowest CGPA to highest CGPA

const ascending = [...students].sort((a, b) => a.cgpa - b.cgpa);


// TASK 3: Sort by CGPA (Descending)
// If CGPA is equal, sort names alphabetically

const ranking = [...students].sort((a, b) => {

    // Check whether both students have the same CGPA
    if (a.cgpa === b.cgpa) {

        // If equal, compare their names alphabetically (A to Z)
        return a.name.localeCompare(b.name);
    }

    // Otherwise, arrange by CGPA (highest first)
    return b.cgpa - a.cgpa;

});


// TASK 4: Sort students by completed credits (Descending)
// Highest credits to lowest credits

const descending_credits = [...students].sort((a, b) => {
    return b.credits - a.credits;
});


// TASK 5: Sort by department (Alphabetically)
// If department is the same, sort by CGPA (Highest first)

const department_ranking = [...students].sort((a, b) => {

    // Check whether both students belong to the same department
    if (a.department === b.department) {

        // If same department, compare their CGPA
        return b.cgpa - a.cgpa;
    }

    // Otherwise, arrange departments alphabetically
    return a.department.localeCompare(b.department);

});


// TASK 6: Find the Top 3 Students based on CGPA

// First, sort students by CGPA (Highest to lowest)
// Then, extract the first 3 students using slice()

const top_three = [...students]
    .sort((a, b) => b.cgpa - a.cgpa)
    .slice(0, 3);


// Displaying the results
console.log("CGPA - Descending:", descending);
console.log("CGPA - Ascending:", ascending);
console.log("Student Ranking:", ranking);
console.log("Credits - Descending:", descending_credits);
console.log("Department Ranking:", department_ranking);
console.log("Top 3 Students:", top_three);
