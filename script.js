const choices = document.querySelectorAll(".choice");
const result = document.getElementById("result");
const winsDisplay = document.getElementById("wins");
const lossesDisplay = document.getElementById("losses");
const tiesDisplay = document.getElementById("ties");
const restartBtn = document.getElementById("restart");

let wins = 0, losses = 0, ties = 0;

choices.forEach(choice => choice.addEventListener("click", play));

function play(){
    const playerChoice = this.dataset.choice;
    const options = ["piedra","papel","tijera"];
    const computerChoice = options[Math.floor(Math.random()*3)];

    if(playerChoice === computerChoice){
        result.textContent = `🤝 Empate! Ambos eligieron ${playerChoice}`;
        result.style.color = "#feca57";
        ties++;
    }
    else if(
        (playerChoice==="piedra" && computerChoice==="tijera") ||
        (playerChoice==="papel" && computerChoice==="piedra") ||
        (playerChoice==="tijera" && computerChoice==="papel")
    ){
        result.textContent = `🎉 Ganaste! ${playerChoice} vence a ${computerChoice}`;
        result.style.color = "#1dd1a1";
        wins++;
    }
    else{
        result.textContent = `😢 Perdiste! ${computerChoice} vence a ${playerChoice}`;
        result.style.color = "#ff6b81";
        losses++;
    }

    updateScore();
}

function updateScore(){
    winsDisplay.textContent = wins;
    lossesDisplay.textContent = losses;
    tiesDisplay.textContent = ties;
}

restartBtn.addEventListener("click", () => {
    wins = 0; losses = 0; ties = 0;
    updateScore();
    result.textContent = "";
});