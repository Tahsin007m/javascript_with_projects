// static = keyword that defines properties or methods that belong
//          to a class itself rather than the objects created
//          from that class(class owns anything static, not the objects)


class MathUtil {

    // Static property: belongs to the class, not individual objects
    static PI = 3.1416;

    // Static method: calculates the diameter without creating an object
    static getDiameter(radius) {
        return radius * 2;
    }

    // Uses the class's static PI property to calculate circumference
    static getCircumference(radius) {
        return (this.PI * 2 * radius);
    }

    // Calculates the area of a circle using PI × radius²
    static getArea(radius) {
        return (this.PI * radius * radius);
    }
}

// Access static properties and methods directly through the class name
console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(10));
console.log(MathUtil.getCircumference(10));
console.log(MathUtil.getArea(10));


class User {

    // Shared counter that tracks the total number of created User objects
    static userCount = 0;

    constructor(username) {
        // Each object gets its own username
        this.username = username;

        // Increase the shared counter whenever a new User object is created
        User.userCount++;
    }
}

// Create three User objects; each creation increases userCount by 1
const user1 = new User("Reza");
const user2 = new User("Raza");
const user3 = new User("Taza");

// Access individual usernames through their respective objects
console.log(user1.username);
console.log(user2.username);
console.log(user3.username);

// Access the shared static property through the User class
console.log(User.userCount);
