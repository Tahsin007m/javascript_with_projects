// getter = special method that makes a property readable, Retrieves a property like a regular property
// setter = special method that makes a property writeable, Updates a property using assignment
// validate and modify a value when reading/writing a property

class Rectangle{
    constructor(width, height){
        this.width = width;
        this.height = height;
    }

    set width(newWidth){
        if(newWidth > 0){
            this._width = newWidth;
        }
        else{
            console.error("Width must be a positive number");
        }
    }
    set height(newheight){
        if(newheight > 0){
            this._height = newheight;
        }
        else{
            console.error("Height must be a positive number");
        }
    }

    get width(){
        return this._width;
    }

    get height(){
        return this._height;
    }
}

const rectangle = new Rectangle(3, 4);

rectangle.width = 5;
rectangle.height = 7;

console.log(rectangle.width);
console.log(rectangle.height);


class BankAccount {
    // Constructor: Initializes the account owner and balance
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    // Getter: Returns account information like a normal property
    get accountInfo() {
        return `Owner: ${this.owner}, Balance: ${this.balance}`;
    }

    // Setter: Deposits money into the account
    // Accepts an amount through property assignment
    set depositAmount(amount) {
        if (amount > 0) {
            // Add the deposit amount to the current balance
            this.balance += amount;
        }
        else {
            console.log("Invalid deposit amount!");
        }
    }

    // Setter: Withdraws money from the account
    set withdrawAmount(amount) {
        // Check if the amount is valid and sufficient balance exists
        if (amount > 0 && amount <= this.balance) {
            // Subtract the withdrawal amount from the balance
            this.balance -= amount;
        }
        else {
            console.log("Insufficient balance or invalid amount!");
        }
    }
}

// Creating an object of the BankAccount class
const account1 = new BankAccount("Tahsin", 5000);

// Accessing the getter to display account information
console.log(account1.accountInfo);

// Using the deposit setter to deposit money
account1.depositAmount = 2000;

// Using the withdrawal setter to withdraw money
account1.withdrawAmount = 1500;

// Displaying the updated account information
console.log(account1.accountInfo);
