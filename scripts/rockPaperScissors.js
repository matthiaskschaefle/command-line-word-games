// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the
// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.

// [2] to select always the index num 2.
const playerMove = process.argv[2];

// Array with the options.
const moves = ['rock', 'paper', 'scissors'];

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

// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.
