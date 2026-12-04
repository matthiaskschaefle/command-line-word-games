// scripts/pigLatin.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

const phrase = process.argv[2];

// If no phrase is given, phrase is undefined, so I print the usage and stop the program (To make sure it works)
if (phrase === undefined) {
    console.log("Usage: node scripts/pigLatin.js \"<phrase>\"");
    process.exit();
}

// split cuts the phrase at every space and gives me an array of words.
const words = phrase.split(" ");

// Go through each word and translate it to Pig Latin.
const translated = words.map(function (word) {
    // Numbers pass through unchanged (!isNaN).
    if (!isNaN(word)) {
        return word;
    }
    // Take punctuation off the end and keep it, to add it back later (used let because it changes).
    let punctuation = "";
    if (".,!?".includes(word[word.length - 1])) {
        punctuation = word[word.length - 1];
        word = word.slice(0, -1);
    }
    // Starts with a vowel: add "way" at the end.
    if ("AEIOUaeiou".includes(word[0])) {
        return word + "way" + punctuation;
    }
    // Two consonants: move the first two letters to the end and add "ay".
    if (!"AEIOUaeiou".includes(word[1])) {
        return word.slice(2) + word.slice(0, 2) + "ay" + punctuation;
    }
    // Consonant + vowel: move the first letter to the end and add "ay".
    return word.slice(1) + word[0] + "ay" + punctuation;
});

// Join the words back into one phrase and print it.
console.log(translated.join(" "));
