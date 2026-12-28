// eventListener = Listen for specific events to create interactive web pages 
//                 events: click, mouseover, mouseout
//                 .addEventListener(event, callback/ function/ arrow functions)


const mybox = document.getElementById("mybox");
const mybtn = document.getElementById("mybtn");

// function changecolor(event)
// {
//     event.target.style.backgroundColor = "tomato";
//     event.target.textContent = "Ouch! 🤕";
// }

mybox.addEventListener("click", event => 
    {
     event.target.style.backgroundColor = "tomato";
     event.target.textContent = "Ouch! 🤕";
    });

mybox.addEventListener("mouseover", event=>{
     event.target.style.backgroundColor = "orange";
     event.target.textContent = "Dont do it 😒";
});

mybox.addEventListener("mouseout", event=>{
     event.target.style.backgroundColor = "lightgreen";
     event.target.textContent = "Click Me 😀";
});

