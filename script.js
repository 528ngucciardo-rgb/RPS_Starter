//Get username to use in site

let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null) {
    playerName = "Little Boy";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";

document.getElementById('playerLabel').textContent = playerName;

//Set scoring variables
let playerWins = 0
let computerWins = 0

//Function that plays the game
function playRound (playerChoice){
    console.log("Player has picked: "+ playerChoice);

    //Get computers choice
    let randomNumber = Math.floor(Math.random() * 3)
    let computerChoice 

    if(randomNumber === 0){

        computerChoice = 'rock';
        }else if(randomNumber ===1){
            computerChoice = 'paper';
        } else {
            computerChoice = 'scissors';
        }
        console.log("Computers choice: " + computerChoice);
}