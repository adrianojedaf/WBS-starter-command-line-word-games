// scripts/caesarCipher.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR007 — Caesar Cipher.
// Read a phrase and a shift number from process.argv. Shift every letter by
// that amount, case-insensitively; a positive shift moves right through the
// alphabet, a negative one moves left. Print the encrypted phrase.
//
// node scripts/caesarCipher.js "hello world" 3
// # khoor zruog

// FR010 — Reject a missing or non-numeric shift.
// If the shift isn't given, or isn't a number, print a usage message instead
// of letting the program crash or silently treat it as zero.

// FR011 — Pass non-letter characters through unchanged.
// Spaces, punctuation and numbers in the input should appear in the output
// exactly as given, never shifted.

let args = process.argv.slice(2);
const alphabet = 'abcdefghijklmnopqrstuvwxyz';
let shiftNumber = Number(args[1]);
let sentenceArr = args[0].split(' ');
let resultArr = [];

function checkArguments(arg1, arg2) {
  const num = Number(arg2);

  if (typeof arg1 === 'string' && arg1 !== '' && arg2 !== undefined && arg2 !== '' && Number.isInteger(num)) {
    return true;
  } else {
    return false;
  }
}

function convertWords() {
  for (word of sentenceArr) {
    let newWord = '';

    for (letter of word) {
      const originalletterIndex = alphabet.indexOf(letter);
      const newletterIndex = originalletterIndex + shiftNumber;

      if (originalletterIndex === -1) {
        newWord += letter;
        continue;
      }

      if (newletterIndex <= alphabet.length - 1) {
        const newletter = alphabet.charAt(originalletterIndex + shiftNumber);
        newWord += newletter;
      } else {
        const newletter = alphabet.charAt(newletterIndex - alphabet.length);
        newWord += newletter;
      }
    }

    resultArr.push(newWord);
  }
}

function getResult(arr) {
  return arr.join(' ');
}

const startGame = () => {
  if (!checkArguments(args[0], args[1])) {
    console.log('Enter a string and a number');
    return;
  }
  convertWords();
  console.log('Result:', getResult(resultArr));
};

startGame();