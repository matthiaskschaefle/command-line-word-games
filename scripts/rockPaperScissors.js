// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the
// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.
const playerMove = process.argv[2]; // [2] to select always the index num 2.

console.log(playerMove);

const moves = ['rock', 'paper', 'scissors']; // Array with the options.

const randomIndex = Math.floor(Math.random() * 3); // Created a random num, used floor so it can be always 0, 1 or 2.

console.log(randomIndex);

const computerMove = moves[randomIndex]; //This line picks a random move from moves, using the random index (above).

console.log(computerMove);


// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.
