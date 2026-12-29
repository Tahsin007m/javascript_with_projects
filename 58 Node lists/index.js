// NodeList = Static collection of HTML elements by (id, class, element)
//            Can be created by using querySelectorAll()
//            Similar to an Array, but no (map, filter, reduce)
//            NodeList won't update to automatically reflect changes

let buttons = document.querySelectorAll(".btn");

// ADD HTML/CSS PROPERTIES

buttons.forEach(button =>{
    button.style.backgroundColor = "green";
    button.textContent += "😎";
});

buttons.forEach(button =>{
    button.addEventListener("mouseover", event=>{
        event.target.style.backgroundColor = "darkgreen";
    });
});

buttons.forEach(button =>{
    button.addEventListener("mouseout", event=>{
        event.target.style.backgroundColor = "green";
    });
});

// ADD AN ELEMENT

const newbtn = document.createElement("button"); // STEP 1
newbtn.textContent = "Button 5"; // STEP 2
newbtn.classList = "btn";

document.body.appendChild(newbtn);     // STEP 3

console.log(buttons);


