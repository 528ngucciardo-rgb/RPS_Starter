let playerName = prompt("What is your name?");

if(playerName === "" || playerName === null) {
    playerName = "Little Boy";
}

document.getElementById('greeting').textContent = "Welcome, " + playerName + "!";

document.getElementById('playerLabel').textContent = playerName;