// neested objects = Objects inside of other objects.
//                   Allows you to represent more complex data structures
//                   Child Objecct is enclosed by a Parent Object

//                   Person{Address{}, ContactInfo{}}
//                   ShoppingCart{Keyboard{}, Mouse{}, Minotor{}}


const student = {
    // Basic student information
    name: "Tahsin",
    age: 22,
    isEnrolled: true,

    // Nested object containing address information
    address: {
        city: "Dhaka",
        country: "Bangladesh",
        postcode: 1229
    },

    // Nested object containing academic information
    academic: {
        university: "North South University",
        department: "CSE",
        semester: "6th"
    },

    // Nested object containing subject grades
    grades: {
        programming: 85,
        mathematics: 90,
        database: 88,
    }
};

// Accessing properties of the main object
console.log(student.name);

// Accessing properties inside nested objects
console.log(student.address.city);
console.log(student.academic.university);
console.log(student.grades.programming);

// Updating properties inside nested objects
student.academic.semester = 7;
student.grades.mathematics = 95;

// Adding a new property to the main object
student.email = "tahsin@example.com";

// Displaying the updated values
console.log(`Updated Semester: ${student.academic.semester}`);
console.log(`Updated Mathematics Grade: ${student.grades.mathematics}`);

// Displaying the complete updated student object
console.log(student);
