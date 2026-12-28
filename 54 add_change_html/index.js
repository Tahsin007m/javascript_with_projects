// ----------- EXAMPLE 1 <h1> ------------

// STEP 1 CREATE THE ELEMENT
const newH1 = document.createElement("h1");

// STEP 2 ADD ATTRIBUTES/PROPERTIES
newH1.textContent = "I like pizza!";
newH1.id = "myh1";
newH1.style.color = "tomato";
newH1.style.textAlign = "center";

// STEP 3 APPEND ELEMENT TO DOM
// document.body.append(newH1);  // bottom
// document.body.prepend(newH1); // top
document.getElementById("box1").append(newH1); // inside box1 
// const box2 = document.getElementById("box2");
// document.body.insertBefore(newH1, box2); // (newelement, current element) // this will put it between box 1 and 2

// REMOVE HTML ELEMENT

// document.getElementById("box1").removeChild(newH1); // remove I like pizza! in newH1