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

const translated = words.map(function (word) {
    if ("aeiou".includes(word[0])) {
        return word + "way";
    }
    if (!"aeiou".includes(word[1])) {
        return word.slice(2) + word.slice(0, 2) + "ay";
    }
    return word.slice(1) + word[0] + "ay";
});
console.log(translated);


// FR006 — English to Pig Latin translator.
// Read a phrase from process.argv and translate it word by word:
//   - starts with a consonant then a vowel: move the first letter to the end, add "ay"
//   - starts with two consonants: move both to the end, add "ay"
//   - starts with a vowel: add "way" to the end
// Print the translated phrase.
//
// node scripts/pigLatin.js "Pig Latin is hard to speak"
// # Igpay Atinlay isway ardhay otay eakspay

// FR009 — Reject a missing phrase.
// If no phrase is given, print a usage message instead of letting the program
// crash.

// FR012 — Pass non-letter characters through unchanged.
// Punctuation and numbers in the input should appear in the output exactly as
// given, not translated or dropped.
