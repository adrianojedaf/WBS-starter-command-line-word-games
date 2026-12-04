// scripts/pigLatin.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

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

let args = process.argv
  .slice(2)
  .join(' ')
  .split(' ');

const mutatedArgs = [];
let finalSentence;

function mutateWords(arr) {
  let vowels = ["a", "e", "i", "o", "u", "A", "E", "I", "O", "U"];

  for (word of args) {
    if (isString(word) && !isSymbol(word) && !isNumber(word)) {
      let firstLetter = word[0];

      if (vowels.includes(firstLetter)) {
        mutatedArgs.push(mutateThirdCase(word));
      } else {
        if (word.length > 1) {
          let secondLetter = word[1];
          vowels.includes(secondLetter)
            ? mutatedArgs.push(mutateFirstCase(word, firstLetter))
            : mutatedArgs.push(
                mutateSecondCase(word, firstLetter, secondLetter),
              );
        }
      }
    } else {
      mutatedArgs.push(word);
    }
  }
}

// First Case: starts with a consonant then a vowel
// move the first letter to the end, add "ay"
function mutateFirstCase(word, firstLetter) {
  let mutatedWord = word.slice(1) + firstLetter.toLowerCase() + "ay";

  if (isUpperCase(firstLetter)) {
    mutatedWord = word.slice(1) + firstLetter.toLowerCase() + "ay";
  }

  return mutatedWord;
}

// Second Case: starts with two consonants
// move both to the end, add "ay"
function mutateSecondCase(word, firstLetter, secondLetter) {
  let mutatedWord =
    word.slice(2) +
    firstLetter.toLowerCase() +
    secondLetter.toLowerCase() +
    "ay";

  if (isUpperCase(firstLetter)) {
    mutatedWord = mutatedWord[0].toUpperCase() + mutatedWord.slice(1);
  }

  return mutatedWord;
}

// Third Case: starts with a vowel
// add "way" to the end
function mutateThirdCase(word) {
  let mutatedWord = word + "way";
  return mutatedWord;
}
function isNumber(word) {
  return Number.isFinite(Number(word));
}

function isSymbol(character) {
  return /^[^\p{L}\p{N}]$/u.test(character);
}

function isString(variable) {
  return typeof variable === "string";
}

function isUpperCase(letter) {
  return letter === letter.toUpperCase() ? true : false;
}

function printResult() {
  finalSentence = mutatedArgs.join(" ");
  return finalSentence;
}

function startGame() {
  if (!args[0]) {
    console.log("Please write something.");
    return;
  }

  mutateWords(args);
  console.log(printResult());
}

startGame();
