/*
An array of objects in JavaScript is a data structure that stores an ordered list of multiple objects inside a single array variable.
It combines two fundamental JavaScript structures:
• Array ([]): An ordered, zero-indexed list used to group multiple items together.
• Object ({}): A collection of key-value pairs used to describe a single item with multiple properties (like a user profile, a product, or a task).
This format is the standard way to handle structured data in JavaScript, such as lists of records returned from a database or a JSON API.
*/ 


// Array containing multiple student objects
const students = [
    { name: "Tahsin", age: 22, department: "CSE", cgpa: 3.75 },
    { name: "Rahim", age: 23, department: "EEE", cgpa: 3.50 },
    { name: "Karim", age: 21, department: "BBA", cgpa: 3.90 },
];

// Printing the complete array of student objects
console.log(students);

// Accessing specific properties using array indexes
console.log(students[0].name);
console.log(students[1].department);

// Using a for loop to print the names of all students
// students.length automatically gets the total number of students
console.log("All Students:");

for (let i = 0; i < students.length; i++) {
    console.log(students[i].name);
}

// Using for...of to print each student's name and CGPA
console.log("Student CGPAs:");

for (let student of students) {
    console.log(`${student.name}: ${student.cgpa}`);
}

// Updating Tahsin's CGPA using the array index
students[0].cgpa = 3.95;

// Adding a new student object to the array using push()
students.push({
    name: "Sakib",
    age: 22,
    department: "CSE",
    cgpa: 3.60
});

// Displaying Tahsin's updated CGPA
console.log(`Updated Tahsin's CGPA: ${students[0].cgpa}`);
