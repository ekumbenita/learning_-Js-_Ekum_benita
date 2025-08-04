const randomNumber = Math.floor(Math.random() * 10) + 1;

function checkGuess() {
    const userGuess = parseInt(document.getElementById('guess').value);
    const result = document.getElementById('result');

    if (userGuess === randomNumber) {
        result.textContent = "Correct, your guess was right!";
    } else if (userGuess < randomNumber) {
        result.textContent = "Too low! Try Again."
    } else if (userGuess > 10){
        result.textContent = "You're out of range.";
    } 
    else{
        result.textContent = "Too high! Try Again."
    }
}