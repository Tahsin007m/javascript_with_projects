// inheritance = allows a new class to inherit properties and methods
//               from an existing class(parent -> child)
//               helps with code resuability

class Animal{ // Parent Class 
    alive = true; 

    eat(){
        console.log(`${this.name} is eating`);
    }
    sleep(){
        console.log(`This ${this.name} is sleeping`);
    }
}

class Cat extends Animal{  // child class
    name = "Tom"; // child's name property, only belongs to this class
}

class Mouse extends Animal{ // child class
    name = "Jerry"; // childs name property, only belongs to this class

    runfast(){  // methods only for mouse class
        console.log(`This ${this.name} runs very fast`);
    }
}

class Dog extends Animal{
    name = "Spike"; 

    power(){  // methods only for dog class
        console.log(`This ${this.name} is very powerfull`);
    }
}

const cat = new Cat();
const mouse = new Mouse();
const dog = new Dog();

mouse.eat(); // Jerry is eating
console.log(cat.alive); // true
dog.sleep(); // This Spike is sleeping
dog.power(); // This Spike is very powerfull
mouse.runfast(); // This Jerry runs very fast
cat.power(); // will show error, because power only belongs to dog class
