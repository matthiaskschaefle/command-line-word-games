// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// [2] to select always the index num 2.
const playerMove = process.argv[2];

// Array with the options.
const moves = ['rock', 'paper', 'scissors'];

// If the move is not in the moves array (or is missing), show how to use the program and stop.
if (!moves.includes(playerMove)) {
    console.log("Invalid move. Please choose rock, paper or scissors.");
    console.log("Usage: node scripts/rockPaperScissors.js <rock|paper|scissors>");
    process.exit();
}

// Created a random num, used floor so it can be always 0, 1 or 2.
const randomIndex = Math.floor(Math.random() * 3);

//This line picks a random move from moves, using the random index (above).
const computerMove = moves[randomIndex];

// If the player's move is the same as the computer's move, it's a draw.
// Else, if the player chose rock and the computer chose scissors, the player wins.
// Else, if the player chose paper and the computer chose rock, the player wins.
// Else, if the player chose scissors and the computer chose paper, the player wins.
// The else runs when none of the conditions above are true, so the player lost.
console.log("You chose " + playerMove + ". Computer chose " + computerMove + ".");

if (playerMove === computerMove) {
    console.log("it's a draw!");
} else if (playerMove === 'rock' && computerMove === 'scissors') {
    console.log("You Win!");
} else if (playerMove === 'paper' && computerMove === 'rock') {
    console.log("You Win!");
} else if (playerMove === 'scissors' && computerMove === 'paper') {
    console.log("You Win!");
} else {
    console.log("You Lose!");
}

