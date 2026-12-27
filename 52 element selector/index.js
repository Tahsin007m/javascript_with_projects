// element selectors = Methods used to target and manipulate HTML elements
//                     They allow you to select one or multiple HTML elements
//                     from the DOM
//
// 1. document.getElementById()          // ELEMENT OR NULL
// 2. document.getElementsClassName()    // HTML COLLECTION
// 3. document.getElementsByTagName()    // HTML COLLECTION
// 4. document.querySelector()           // ELEMENT OR NULL
// 5. document.querySelectorAll()        // NODELIST

const heading = document.getElementById("Head");
heading.style.backgroundColor = "green";
heading.style.textAlign = "center";
console.log(heading);

const fruits = document.getElementsByClassName("fruits");
console.log(fruits);

fruits[0].style.backgroundColor = "red";
fruits[1].style.backgroundColor = "orange";
fruits[2].style.backgroundColor = "yellow";

// HTML COLLECTIONS ARE ITERABLE
// HTML COLLECTIONS DO NOT HAVE A FOREACH FUNCTION

// Array.from(fruits).forEach(x =>{
//     x.textContent.;
// });

const h4Elements = document.getElementsByTagName("h4");
const lists = document.getElementsByTagName("li");

console.log(h4Elements);

for(let x of h4Elements){
    x.style.backgroundColor = "blue";
}

h4Elements[1].style.backgroundColor = "cyan";

for(let x of lists){
    x.style.backgroundColor = "lightgreen";
}

const element = document.querySelector(".fruits")
// element.style.backgroundColor = "red"; // apple will be in red, it only selects the first one

const fruit = document.querySelectorAll(".fruits");
// fruit[1].style.backgroundColor = "white"; // orange in white
