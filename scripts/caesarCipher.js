// scripts/caesarCipher.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.
const phrase = process.argv[2];

// Number turns the shift text into a number, so I can do math with it.
const shift = Number(process.argv[3]);

// If the shift is missing or not a number, print the usage and stop the program. (make sure it works)
if (isNaN(shift)) {
    console.log("Usage: node scripts/caesarCipher.js \"<phrase>\" <shift>");
    process.exit();
}

// toLowerCase makes everything small letters, then split("") cuts the phrase into single letters.
const letters = phrase.toLowerCase().split("");

// All 26 letters, so every letter has a position (index) from 0 to 25.
const alphabet = 'abcdefghijklmnopqrstuvwxyz';

// Go through each character and shift it. (map passes through every letter, one by one.)
const encrypted = letters.map(function (char) {
    // Find the position of the character in the alphabet (-1 if it is not a letter).
    const index = alphabet.indexOf(char);
    // Not a letter (space, punctuation, number): return it unchanged.
    if (index === -1) {
        return char;
    }
    // I move the letter by the shift. % 26 goes back to "a" after "z", and + 26 makes negative shifts work.
    return alphabet[((index + shift) % 26 + 26) % 26];
});

// Join the characters back into one text and print it.
console.log(encrypted.join(""));
