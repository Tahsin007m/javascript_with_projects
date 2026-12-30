// classList = Element property in Javascript used to interact
//             with an element's list of classes (CSS classes)
//             Allows you to make resuable classes for many elements 
//             across your webpage 

// add()
// remove()
// ToggleEvent(Remove if present, Add if not)
// replace(oldClass, newClass)
// contains()          

const mybutton = document.getElementById("btn");
mybutton.classList.add("enable");
mybutton.classList.remove("enable");

mybutton.addEventListener("mouseover", event=>{
    event.target.classList.add("hover");
});