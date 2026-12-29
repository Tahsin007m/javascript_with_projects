// ROCK PAPER SCISSORS GAME

const choices = ["rock", "paper", "scissors"];

const playerdisplay = document.getElementById("playerdisplay");
const computerdisplay = document.getElementById("computerdisplay");
const resultdisplay = document.getElementById("resultdisplay");
const playerscore = document.getElementById("playerscoredisplay");
const computerscore = document.getElementById("computerscoredisplay");
let pscore = 0;
let cscore = 0;

function playgame(playerchoice){

    const com_choice = choices[Math.floor(Math.random() * 3)]; // random index for choice 
    let result = "";

    if(playerchoice === com_choice){
        result = "IT'S A TIE🫡";
    }
    else{
        switch(playerchoice){
            case "rock":
                result = (com_choice === 'scissors') ? "YOU WIN!😃😃" : "YOU LOST🤕🤕";
                break;
            case "paper":
                result = (com_choice === 'rock') ? "YOU WIN!😃😃" : "YOU LOST🤕🤕";
                break;
            case "scissors":
                result = (com_choice === 'paper') ? "YOU WIN!😃😃" : "YOU LOST🤕🤕";
                break;    
        }
    }
    playerdisplay.textContent = `PLAYER: ${playerchoice}`;
    computerdisplay.textContent = `COMPUTER: ${com_choice}`;
    resultdisplay.textContent = result;

    resultdisplay.classList.remove("greentext", "redtext");

    switch(result){
        case "YOU WIN!😃😃":
            resultdisplay.classList.add("greentext");
            pscore++;
            playerscore.textContent = pscore;
            break;
        case "YOU LOST🤕🤕":
            resultdisplay.classList.add("redtext");
            cscore++;
            computerscore.textContent = cscore;
            break;
    }
};

