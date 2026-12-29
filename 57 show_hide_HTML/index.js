const button = document.getElementById("btn");
const image = document.getElementById("img");

button.addEventListener("click", event=>{

    if( image.style.display === "none"){
         image.style.display = "block";
         button.textContent = "Hide";
    }
    else{
        image.style.display = "none";
        button.textContent = "Show";
    }

});