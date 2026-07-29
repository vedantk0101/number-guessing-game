// ------------------------------
// Number Guessing Game
// ------------------------------

let secretNumber;
let maxNumber = 100;

let attempts = 0;
let score = 100;
let timer = 0;
let timerInterval;

let previousGuesses = [];

// Elements
const guessInput = document.getElementById("guessInput");
const guessBtn = document.getElementById("guessBtn");
const restartBtn = document.getElementById("restartBtn");

const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const scoreDisplay = document.getElementById("score");
const highScoreDisplay = document.getElementById("highScore");
const previousGuessesDisplay = document.getElementById("previousGuesses");
const timerDisplay = document.getElementById("timer");
const difficulty = document.getElementById("difficulty");

// ------------------------------
// High Score
// ------------------------------

let highScore = localStorage.getItem("highScore");

if (highScore === null) {
    highScore = 0;
}

highScoreDisplay.textContent = highScore;

// ------------------------------
// Timer
// ------------------------------

function startTimer() {

    clearInterval(timerInterval);

    timer = 0;

    timerInterval = setInterval(() => {

        timer++;

        const minutes = String(Math.floor(timer / 60)).padStart(2, "0");
        const seconds = String(timer % 60).padStart(2, "0");

        timerDisplay.textContent = `${minutes}:${seconds}`;

    }, 1000);

}

// ------------------------------
// Start Game
// ------------------------------

function startGame() {

    attempts = 0;
    score = 100;

    previousGuesses = [];

    message.textContent = "Start Guessing!";
    message.className = "message";

    attemptsDisplay.textContent = attempts;
    scoreDisplay.textContent = score;

    previousGuessesDisplay.textContent = "None";

    guessInput.value = "";

    if (difficulty.value === "easy") {
        maxNumber = 50;
    }

    if (difficulty.value === "medium") {
        maxNumber = 100;
    }

    if (difficulty.value === "hard") {
        maxNumber = 500;
    }

    secretNumber = Math.floor(Math.random() * maxNumber) + 1;

    guessInput.max = maxNumber;

    startTimer();

}

// ------------------------------
// Guess
// ------------------------------

function makeGuess() {

    const guess = Number(guessInput.value);

    if (!guess || guess < 1 || guess > maxNumber) {

        message.textContent = `Enter a number between 1 and ${maxNumber}`;
        message.className = "message";

        return;

    }

    attempts++;

    attemptsDisplay.textContent = attempts;

    previousGuesses.push(guess);

    previousGuessesDisplay.textContent = previousGuesses.join(", ");

    if (guess === secretNumber) {

        message.textContent = "🎉 Correct! You Win!";
        message.className = "message win";

        clearInterval(timerInterval);

        if (score > highScore) {

            highScore = score;

            localStorage.setItem("highScore", highScore);

            highScoreDisplay.textContent = highScore;

        }

        guessBtn.disabled = true;

        return;

    }

    if (guess > secretNumber) {

        message.textContent = "📈 Too High!";
        message.className = "message high";

    } else {

        message.textContent = "📉 Too Low!";
        message.className = "message low";

    }

    score -= 10;

    if (score < 0) {
        score = 0;
    }

    scoreDisplay.textContent = score;

    if (attempts >= 10) {

        message.textContent =
            `❌ Game Over! Number was ${secretNumber}`;

        message.className = "message";

        clearInterval(timerInterval);

        guessBtn.disabled = true;

    }

    guessInput.value = "";
    guessInput.focus();

}

// ------------------------------
// Events
// ------------------------------

guessBtn.addEventListener("click", makeGuess);

guessInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {
        makeGuess();
    }

});

restartBtn.addEventListener("click", function () {

    guessBtn.disabled = false;

    startGame();

});

difficulty.addEventListener("change", function () {

    guessBtn.disabled = false;

    startGame();

});

// ------------------------------
// Start
// ------------------------------

startGame();