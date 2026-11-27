// classes = (ES6 feature) provides a more structured and cleaner way to
//           work with objects compared to traditional constructor functions
//           ex, static keyword, encapsulation, inheritance

class Products{ // Create Products class
    constructor(name, price){
        this.name = name;  // assigning parameters using this
        this.price = price;
    }

    displayProduct(){  // creating a method under the class
        console.log(`Product: ${this.name}`); 
        console.log(`Price $${this.price}`);
    }

    calculateTotal(salesTax){  // method 
        return this.price + (this.price * salesTax);
    }
}

const salesTax = 0.05; 

const product1 = new Products("PS5", 599);
const product2 = new Products("MacBook M4", 499);
const product3 = new Products("Mobile Phone", 299);

product1.displayProduct();
//product2.displayProduct();
//roduct3.displayProduct();

const total = product1.calculateTotal(salesTax);

console.log(total);

// Task

class Book{  // Book class
    constructor(title, author, year, price){ // constructor with 4 parameters
        this.title = title;
        this.author = author;
        this.year = year;
        this.price = price;
    }

    getInfo() { // gets the value in 4 parameters and prints them
    console.log(`Title: ${this.title}`);
    console.log(`Author: ${this.author}`);
    console.log(`Year: ${this.year}`);
    console.log(`Price: ${this.price}`);
    }
}

const B1 = new Book("The Alchemist", "Paulo Coelho", 1988, 450);
const B2 = new Book("Atomic Habits", "James Clear", 2018, 600);

B1.getInfo();
B2.getInfo();
