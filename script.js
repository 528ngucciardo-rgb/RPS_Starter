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

        computerChoice = 'Bulbasaur';
        } else if(randomNumber ===1){
            computerChoice = 'Charmander';
        } else {
            computerChoice = 'Squirtle';
        }
        console.log("Computers choice: " + computerChoice);

//Show choices as images on screen
document.getElementById('playerImg').src = "images/" + playerChoice + ".png";
document.getElementById('computerImg').src = "images/" + computerChoice + ".png";

//Get winner
let winner;

if(playerChoice === computerChoice){
    winner = "tie";
} else if ((playerChoice === 'Bulbasaur' && computerChoice === 'Squirtle') || (playerChoice === 'Charmander' && computerChoice === 'Bulbasaur') || (playerChoice === 'Squirtle' && computerChoice === 'Charmander'))
{
    winner = "player";
} else {
    winner = "computer";
}

console.log("Winner is: " + winner);

//Show messages and update score
let baseMessage = "You picked " + playerChoice + " and the computer picked " + computerChoice + ". ";

if (winner === "tie") {
    document.getElementById('roundResult').textContent = baseMessage + "It's a tie!";
} else if (winner === "player") {
    document.getElementById('roundResult').textContent = baseMessage + playerName + " wins this round!";
    playerWins = playerWins + 1;
    document.getElementById('playerScore').textContent = playerWins;
} else {
    document.getElementById('roundResult').textContent = baseMessage + "Computer wins this round!";
    computerWins = computerWins + 1;
    document.getElementById('computerScore').textContent = computerWins;
}

//Keep track of score
console.log("Score: " + playerWins + " - " + computerWins);

if (playerWins === 2) {
    document.getElementById('winMessage').textContent = playerName + " wins the series!";
    document.getElementById('winBanner').classList.remove('d-none');
    document.getElementById('choiceButtons').classList.add('d-none');
    document.body.style.backgroundColor = "#00ff00";
} else if (computerWins === 2) {
    document.getElementById('winMessage').textContent = "Computer wins the series!";
    document.getElementById('winBanner').classList.remove('d-none');
    document.getElementById('choiceButtons').classList.add('d-none');
    document.body.style.backgroundColor = "#ff0000";
}

}

//Play again
function resetGame() {

    playerWins= 0;
    computerWins = 0;
    roundNumber = 0;

    document.getElementById('playerScore').textContent = 0;
    document.getElementById('computerScore').textContent = 0;

    document.getElementById('playerImg').src = "images/mystery.svg";
    document.getElementById('computerImg').src = "images/mystery.svg";

    document.getElementById('roundResult').textContent = "Choose now!";

    document.getElementById('winBanner').classList.add('d-none');
    document.getElementById('choiceButtons').classList.remove('d-none');

    document.body.style.backgroundColor = "";
}

playerWins = 0;
computerWins = 0;

roundNumber = 0;
document.getElementById('roundHistory').innerHTML = "";