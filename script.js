// Refined game logic
const choices = ['rock', 'paper', 'scissors'];
const symbols = {
    rock: '🪨',
    paper: '📄',
    scissors: '✂️'
};

let playerScore = 0;
let computerScore = 0;
let round = 1;

const playerScoreElement = document.getElementById('player-score');
const computerScoreElement = document.getElementById('computer-score');
const roundElement = document.getElementById('round-count');
const messageElement = document.getElementById('message');
const playerChoiceDisplay = document.getElementById('player-choice');
const computerChoiceDisplay = document.getElementById('computer-choice');
const choiceButtons = document.querySelectorAll('.choice');
const resetButton = document.getElementById('reset-game');

function getComputerChoice() {
    return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) return 'tie';
    if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'player';
    }
    return 'computer';
}

function updateUI(playerChoice, computerChoice, result) {
    playerChoiceDisplay.textContent = symbols[playerChoice];
    computerChoiceDisplay.textContent = symbols[computerChoice];
    playerScoreElement.textContent = playerScore;
    computerScoreElement.textContent = computerScore;
    roundElement.textContent = round;

    if (result === 'player') {
        messageElement.textContent = 'You win this round!';
        messageElement.style.color = '#64ffda';
    } else if (result === 'computer') {
        messageElement.textContent = 'Computer wins this round!';
        messageElement.style.color = '#e74c3c';
    } else {
        messageElement.textContent = "It's a tie!";
        messageElement.style.color = '#8892b0';
    }
}

function handleGameEnd() {
    choiceButtons.forEach(button => button.disabled = true);
    if (playerScore > computerScore) {
        messageElement.textContent = 'Congratulations! You Won The Game!';
        messageElement.style.color = '#64ffda';
    } else if (computerScore > playerScore) {
        messageElement.textContent = 'Game Over! Computer Wins The Game!';
        messageElement.style.color = '#e74c3c';
    } else {
        messageElement.textContent = "It's a Tie Game! Try Again!";
        messageElement.style.color = '#8892b0';
    }
}

function handleChoice(event) {
    if (round > 5) return;

    const playerChoice = event.currentTarget.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    if (result === 'player') playerScore++;
    else if (result === 'computer') computerScore++;

    updateUI(playerChoice, computerChoice, result);

    if (round === 5) {
        handleGameEnd();
    }
    round++;
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    round = 1;

    playerScoreElement.textContent = '0';
    computerScoreElement.textContent = '0';
    roundElement.textContent = '1';
    playerChoiceDisplay.textContent = '?';
    computerChoiceDisplay.textContent = '?';
    messageElement.textContent = 'Make your choice!';
    messageElement.style.color = '#64ffda';

    choiceButtons.forEach(button => button.disabled = false);
}

choiceButtons.forEach(button => button.addEventListener('click', handleChoice));
resetButton.addEventListener('click', resetGame);
resetGame();