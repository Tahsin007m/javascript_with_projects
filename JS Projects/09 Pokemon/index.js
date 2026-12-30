async function fetchData(){
    try{

        const pokemonName = document.getElementById("pokemonName").value.toLowerCase();
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
        if(!response.ok){
            throw new Error("Could not fetch resource");
        }
        
        const data = await response.json();
        const pokemonsprite = data.sprites.front_default;
        const img = document.getElementById("pokemonSprite");

        img.src = pokemonsprite;
        img.style.display = "block";
    }
    catch(error){
        console.log(error);
    }
}