
// closure = A function defined inside of another function,
//           the inner function has access to the variables
//           and scope of the outer function
//           Allow for private variables and state maintenance
//           Used frequently in JS frameworks

function outer(){ // outer function

    let message = "hello"; // has message variable with "hello"
    function inner(){  // inner function
        console.log(message); // prints the variable(message) of outer function
    }

    inner(); // calls the inner function, prints hello
}

outer(); // calls the outer funcion which contains the inner function

function counter(){

    let count = 0; // count starts from 0 at outer function
    
    function increment(){ // inner function increment
        count++; // increases the count by 1
        console.log(`Count increased to ${count}`);
    }
    return {increment};
}

const count = counter();

count.increment(); // 1
count.increment(); // 2
count.increment(); // 3

// at each increment the count is incremented by 1
