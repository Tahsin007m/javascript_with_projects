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

// EXCERCISE - PERSONAL BANK ACCOUNT SYSTEM


const bankAccount = {
    // Basic account information
    owner: "Tahsin",
    accountNumber: "NSU12345",
    balance: 5000,

    // Nested object containing bank details
    bank: {
        name: "Southeast Bank",
        branch: "Banani",
        city: "Dhaka"
    },

    // Method to display account owner's name and current balance
    showBalance() {
        console.log(`Account Owner: ${this.owner}`);
        console.log(`Current Balance: ${this.balance}`);
    },

    // Method to deposit money into the account
    // Accepts the deposit amount as a parameter
    deposit(amount) {
        if (amount > 0) {
            // Add the deposit amount to the current balance
            this.balance += amount;
        }
        else {
            console.log("Invalid deposit amount!");
        }
    },

    // Method to withdraw money from the account
    // Checks whether the amount is valid and sufficient balance exists
    withdraw(amount) {
        if (amount > 0 && amount <= this.balance) {
            // Subtract the withdrawal amount from the balance
            this.balance -= amount;
        }
        else {
            console.log("Insufficient balance or invalid amount!");
        }
    },

    // Method to display information from the nested bank object
    showBankInfo() {
        console.log("------ Bank Details ------");

        // Accessing nested object properties using this.bank
        console.log(`Bank Name: ${this.bank.name}`);
        console.log(`Branch: ${this.bank.branch}`);
        console.log(`City: ${this.bank.city}`);
    }
};

// Displaying the initial account information
bankAccount.showBalance();

// Depositing money and displaying the updated balance
bankAccount.deposit(2000);
bankAccount.showBalance();

// Withdrawing money and displaying the updated balance
bankAccount.withdraw(1500);
bankAccount.showBalance();

// Displaying bank details
bankAccount.showBankInfo();

    
    
