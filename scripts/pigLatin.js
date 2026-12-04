// scripts/pigLatin.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

const phrase = process.argv[2];

//If no phrase is given, phrase is undefined, so I print the usage and stop the program
if (phrase === undefined) {
    console.log("Usage: node scripts/pigLatin.js \"<phrase>\"");
    process.exit();
}

//split cuts the phrase at every space and gives me an array of words.
const words = phrase.split(" ");

// Go through each word and translate it to Pig Latin.
const translated = words.map(function (word) {
    // Starts with a vowel: add "way" at the end.
    if ("aeiou".includes(word[0])) {
        return word + "way";
    }
    // Two consonants: move the first two letters to the end and add "ay".
    if (!"aeiou".includes(word[1])) {
        return word.slice(2) + word.slice(0, 2) + "ay";
    }
    // Consonant + vowel: move the first letter to the end and add "ay".
    return word.slice(1) + word[0] + "ay";
});

// Join the words back into one phrase and print it.
console.log(translated.join(" "));
