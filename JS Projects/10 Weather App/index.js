// WEATHER APP

const weatherForm = document.querySelector(".weather_form");
const cityInput = document.querySelector(".city_input");
const card = document.querySelector(".card");
const APIKey = "5ce7dfda47647e30030517d07d32e8cd";

weatherForm.addEventListener("submit", async event => {

    event.preventDefault();

    const city = cityInput.value;
    if(city){
        try{
            const weatherData = await getWeatherData(city);
            displayWeatherInfo(weatherData);
        }
        catch(error){
            console.error(error);
            display_error(error);
        }
    }
    else{
        display_error("Please enter a city");
    }
});

async function getWeatherData(city){

    const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${APIKey}`;

    const response = await fetch(apiurl);

    if(!response){
        throw new Error("Could not fetch weather data");
    }

    return await response.json();
}

function displayWeatherInfo(data){
    
    const {name: city, 
           main: {temp, humidity}, 
           weather: [{description, id}]} = data;

    card.textContent = "";
    card.style.display = "flex";   
    
    const citydisplay = document.createElement("h1");
    const tempdisplay = document.createElement("p");
    const humiditydisplay = document.createElement("p");
    const descdisplay = document.createElement("p");
    const weatherdisplay = document.createElement("p");

    citydisplay.textContent = city;
    tempdisplay.textContent = `${temp}°`;

    citydisplay.classList.add("citydisplay");
    tempdisplay.classList.add("tempdisplay");


    card.appendChild(citydisplay);
    card.appendChild(tempdisplay);
}

function getWeatherEmoji(weather_id){

}
function display_error(errorMessage){

    const errorDisplay = document.createElement("p");
    errorDisplay.textContent = errorMessage;
    errorDisplay.classList.add("error");

    card.textContent = "";
    card.style.display = "flex";
    card.appendChild(errorDisplay);
}
