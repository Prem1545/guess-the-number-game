let randomNumber = Math.ceil(Math.random() * 100);
let count = 1;

const guessed = document.getElementById("guessed");
const result = document.getElementById("result");
const attempts = document.getElementById("attempts");
const restartBtn = document.getElementById("restartBtn");
const guessBtn = document.getElementById("btn1");

function checknumber() {

    let guessedNumber = guessed.value;

    if (guessedNumber === "") {
        result.style.color = "red";
        result.textContent = "Please enter a number.";
        return;
    }

    guessedNumber = Number(guessedNumber);

    if (guessedNumber < 0 || guessedNumber > 100) {
        result.style.color = "red";
        result.textContent = "Enter a number between 0 and 100.";
        guessed.value = "";
        guessed.focus();
        return;
    }

    if (guessedNumber === randomNumber) {

        result.style.color = "green";
        result.textContent = "🎉 Congratulations! You guessed correctly.";

        guessBtn.disabled = true;
        restartBtn.style.display = "inline-block";

        return;
    }

    if (guessedNumber > randomNumber) {
        result.style.color = "red";
        result.textContent = "📈 Too High!";
    } else {
        result.style.color = "red";
        result.textContent = "📉 Too Low!";
    }

    count++;

    attempts.textContent = `Attempts Left : ${6 - count}`;

    guessed.value = "";
    guessed.focus();

    if (count > 5) {
        result.style.color = "red";
        result.textContent = `Game Over! The correct number was ${randomNumber}`;

        guessBtn.disabled = true;
        restartBtn.style.display = "inline-block";
    }
}

function restartGame() {

    randomNumber = Math.ceil(Math.random() * 100);
    count = 1;

    guessed.value = "";
    guessed.focus();

    result.textContent = "";
    attempts.textContent = "Attempts Left : 5";

    guessBtn.disabled = false;
    restartBtn.style.display = "none";
}