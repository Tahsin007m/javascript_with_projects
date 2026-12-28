// DOM Navigation = The process of nagivating through the structure
//                  of an HTML document using JS

// .firstElementChild   
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children              

// ------------ .firstElementChild -------------

const element1 = document.getElementById("fruits");
const firstChild = element1.firstElementChild;
firstChild.style.backgroundColor ="yellow";

// ------------ .firstElementChild -------------

const element2 = document.getElementById("dessert");
const lastChild = element2.lastElementChild;
lastChild.style.backgroundColor ="cyan";

// ------------ .nextElementSibling -------------

const element3 = document.getElementById("cake");
const nextSib = element3.nextElementSibling;
nextSib.style.backgroundColor = "blue";


// ------------ .previousElementSibling -------------

const element4 = document.getElementById("pie");
const prevSib = element4.previousElementSibling;
prevSib.style.backgroundColor = "green";

// ------------ .parentElement -------------

const e = document.getElementById("apple");
const parent = e.parentElement;
//parent.style.backgroundColor = "yellow"; // entire list under apple that is fruits will be yellow

// ------------ .children -------------

const x = document.getElementById("vegetables");
const child = x.children;

Array.from(child).forEach(child=>{
    child.style.backgroundColor = "purple";
});