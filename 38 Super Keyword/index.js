// super = keyword is used in classes to call the constructor or access
//         the properties and methods of a parent(superclass)
//         this = this object
//         super = the parent


// Parent Class
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    // Parent class method
    introduce() {
        console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
    }
}

// Child Class inherits from Person
class Student extends Person {
    constructor(name, age, studentID) {

        // Calls the parent constructor to initialize name and age
        super(name, age);

        // Additional property of the Student class
        this.studentID = studentID;
    }

    // Method specific to the Student class
    study() {
        console.log(`${this.name} is studying`);
    }

    // Method Overriding: Redefining the parent's introduce() method
    introduce() {

        // Calls the introduce() method of the parent class
        super.introduce();

        // Adds additional information specific to Student
        console.log(`My student ID is ${this.studentID}`);
    }
}

// Creating an object of the Student class
const student1 = new Student("Tahsin", 22, "NSU123");

// Calling methods
student1.introduce();
student1.study();
student1.introduce();

/* 
KEY CONCEPTS 
-------------------------------------------------------------------
extends              ->   Inherits a parent class
super()              ->   Calls the parent constructor
super.method()       ->   Calss a parent class method
this                 ->   Refers to the current object
Method overriding    ->   Redefining a parent method in the child class

*/
