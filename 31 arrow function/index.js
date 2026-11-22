// arrow function =  a concise way to write function expressions
//                   good for simple functions that you use only once
//                   (parameters) => some code

/*
function hello(){         function declaration method
    console.log("Hello"); 
}

hello();

const hello = function(){  function expression method
    console.log("Hello");
}
hello();
*/

const hello = (name, age, Id) => {
                                  console.log(`Hello ${name}`);
                                  console.log(`You are ${age} years old`);
                                  console.log(`Your ID is ${Id}`);
                                 }

hello("Tahsin", 23, "2511769042");

setTimeout(() => console.log("Bye"), 3000);

const numbers = [1, 2, 3, 4, 5, 6];
const squares = numbers.map((element)=> Math.pow(element, 2));
const cubes = numbers.map((element)=> Math.pow(element, 3));
const evenNums = numbers.filter((element)=> element % 2 == 0);
const oddNums = numbers.filter((element)=> element % 2 == 1);
const total = numbers.reduce((accumulator, element)=> accumulator + element);

console.log(squares);
console.log(cubes);
console.log(evenNums);
console.log(oddNums);
console.log(total);

// Small Task
/*
// 1. Two parameters
function multiply(a, b) {
  return a * b;
}

// 2. One parameter
function square(n) {
  return n * n;
}

// 3. No parameters
function greet() {
  return "Hello!";
}

// 4. Returns an object
function makeStudent(name, marks) {
  return { name: name, marks: marks };
}

// 5. Callback: rewrite the function expression inside map
const numbers = [1, 2, 3, 4];
const evens = numbers.filter(function (n) {
  return n % 2 === 0;
});
 */

// rewriting the above functions as arrow functions

const multiply = (a, b) => a * b;
const square = (n) => n*n;
const greet = () => "Hello!";
const makeStudent = (name, marks) => ({ name: name, marks: marks });
const integers = [1, 2, 3, 4];
const evens = integers.filter((num)=>num%2==0);

console.log(multiply(4, 5));          // 20
console.log(square(6));               // 36
console.log(greet());                 // Hello!
console.log(makeStudent("Ali", 85));  // { name: 'Ali', marks: 85 }
console.log(evens);                   // [2, 4]
