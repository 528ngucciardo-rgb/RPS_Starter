//Get username to use in site

let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null) {
    playerName = "Trainer";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";

document.getElementById('playerLabel').textContent = playerName;

document.querySelectorAll('.pokemon-card').forEach(function (card) {
    const cry = document.getElementById(card.dataset.cry);

    card.addEventListener('mouseenter', function () {
        cry.currentTime = 0;
        const playback = cry.play();
        if (playback) {
            playback.catch(function (error) {
                console.error("Could not play Pokémon cry:", error);
            });
        }
    });

    card.addEventListener('mouseleave', function () {
        cry.pause();
        cry.currentTime = 0;
    });
});

//Set scoring variables
let playerWins = 0
let computerWins = 0
let roundNumber = 0
let battleHistory = []
let firstRoundStarted = false
let roundInProgress = false
let previousComputerChoice = null
let faintTimer
let finishRoundTimer

const battleScreen = document.querySelector('.battle-screen')
const playerCard = document.querySelector('.player-card')
const rivalCard = document.querySelector('.rival-card')
const historyList = document.getElementById('historyList')
const historyPanel = document.getElementById('historyPanel')

function setChoiceButtonsDisabled(disabled) {
    document.querySelectorAll('#choiceButtons button').forEach(function (button) {
        button.disabled = disabled
    })
}

function showBattleHistory() {
    historyList.innerHTML = ''

    battleHistory.forEach(function (result) {
        const historyItem = document.createElement('li')
        historyItem.textContent = result
        historyList.appendChild(historyItem)
    })

    historyPanel.classList.remove('d-none')
}

function saveBattleHistory(winner) {
    const roundWinner = winner === 'player' ? 'Player' : 'Computer'
    const matchScore = winner === 'player'
        ? `${playerWins}-${computerWins}`
        : `${computerWins}-${playerWins}`
    battleHistory.push(
        `Round ${battleHistory.length + 1}: ${roundWinner} wins ${matchScore}`
    )
    showBattleHistory()
}

document.querySelectorAll('.pokemon-pick').forEach(function (pick) {
    pick.addEventListener('change', function () {
        if (firstRoundStarted) {
            return
        }

        firstRoundStarted = true
        document.querySelectorAll('.pokemon-pick').forEach(function (pokemonPick) {
            pokemonPick.disabled = true
        })
        setChoiceButtonsDisabled(true)

        const playerChoice = pick.id.replace('choose', '')
        window.setTimeout(function () {
            playRound(playerChoice)
        }, 2300)
    })
})

//Function that plays the game
function playRound (playerChoice){
    if (roundInProgress || playerWins === 2 || computerWins === 2) {
        return
    }

    roundInProgress = true
    roundNumber += 1
    setChoiceButtonsDisabled(true)

    battleScreen.classList.remove('attack-active')
    playerCard.classList.remove('pokemon-lost')
    rivalCard.classList.remove('pokemon-lost')

    console.log("Player has picked: "+ playerChoice);

    //Get computers choice
    const computerChoices = ['Bulbasaur', 'Charmander', 'Squirtle']
    const availableChoices = computerChoices.filter(function (choice) {
        return choice !== previousComputerChoice
    })
    const computerChoice = availableChoices[Math.floor(Math.random() * availableChoices.length)]
    previousComputerChoice = computerChoice
    console.log("Computers choice: " + computerChoice);

//Show choices as images on screen
document.getElementById('playerImg').src = "images/" + playerChoice.toLowerCase() + ".png";
document.getElementById('computerImg').src = "images/" + computerChoice.toLowerCase() + ".png";

void battleScreen.offsetWidth
battleScreen.classList.add('attack-active')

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
let baseMessage = "Round " + roundNumber + ": You picked " + playerChoice + " and the computer picked " + computerChoice + ". ";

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

if (winner !== "tie") {
    const losingCard = winner === "player" ? rivalCard : playerCard
    faintTimer = window.setTimeout(function () {
        losingCard.classList.add('pokemon-lost')
    }, 1250)
}

finishRoundTimer = window.setTimeout(function () {
    battleScreen.classList.remove('attack-active')
    roundInProgress = false
    if (playerWins === 2) {
        document.getElementById('winMessage').textContent = playerName + " wins the series!";
        document.getElementById('winBanner').classList.remove('d-none');
        document.getElementById('choiceButtons').classList.add('d-none');
        document.body.style.backgroundColor = "#00ff00";
        saveBattleHistory('player')
    } else if (computerWins === 2) {
        document.getElementById('winMessage').textContent = "Computer wins the series!";
        document.getElementById('winBanner').classList.remove('d-none');
        document.getElementById('choiceButtons').classList.add('d-none');
        document.body.style.backgroundColor = "#ff0000";
        saveBattleHistory('computer')
    } else {
        setChoiceButtonsDisabled(false)
    }
}, 2000)

}

//Play again
function resetGame() {
    window.clearTimeout(faintTimer)
    window.clearTimeout(finishRoundTimer)
    roundInProgress = false
    previousComputerChoice = null
    playerWins= 0;
    computerWins = 0;
    roundNumber = 0

    battleScreen.classList.remove('attack-active')
    playerCard.classList.remove('pokemon-lost')
    rivalCard.classList.remove('pokemon-lost')
    setChoiceButtonsDisabled(false)

    document.getElementById('playerScore').textContent = 0;
    document.getElementById('computerScore').textContent = 0;

    document.getElementById('playerImg').src = "images/pokeball.svg";
    document.getElementById('computerImg').src = "images/pokeball.svg";

    document.getElementById('roundResult').textContent = "Choose your next Pokémon!";

    document.getElementById('winBanner').classList.add('d-none');
    document.getElementById('choiceButtons').classList.remove('d-none');

    document.body.style.backgroundColor = "";
}
