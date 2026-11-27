// constructor =  special method for defining the
//                properties and methods of objects


// Constructor function for creating Car objects
function Car(make, model, year, color) 
{
    // Assign the received arguments to the new car object
    this.make = make;
    this.model = model;
    this.year = year;
    this.color = color;

    // Method that displays which car is being driven
    this.drive = function(){
        console.log(`You drive the ${this.model}`);
    };
}

// Create two separate Car objects using the constructor
const car1 = new Car("Buggati", "Chiron", 2018, "Black");
const car2 = new Car("Ferrari", "La Ferrari", 2024, "Red");

// Access individual properties of car1
console.log(car1.make);
console.log(car1.model);
console.log(car1.year);
console.log(car1.color);

// Call the drive method of car2
car2.drive();


// Task: Bank Account Constructor

// Constructor function for creating BankAccount objects
function BankAccount(accountHolder, accountNumber, balance){
    this.accountHolder = accountHolder;
    this.accountNumber = accountNumber;
    this.balance = balance;
    
    // Deposit method increases the balance and returns the updated amount
    function deposit(amount){
        return this.balance += amount;
    }

    // Attach deposit() to the object so it can be called using acc1.deposit()
    this.deposit = deposit;
}

// Create two separate bank account objects
const acc1 = new BankAccount("Alex", 1025, 5000);
const acc2 = new BankAccount("John", 2048, 12000);

// Display both account objects with their initial properties
console.log(acc1);
console.log(acc2);

// Deposit 2000 into Alex's account and store the updated balance
let a = acc1.deposit(2000);
console.log(a);
