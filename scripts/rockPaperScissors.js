// scripts/rockPaperScissors.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR005 — Rock Paper Scissors.
// Read the player's move from process.argv, generate a random move for the
// computer, decide the winner (or a draw) by the rules of the game, and print
// the result to the console.
//
// node scripts/rockPaperScissors.js rock
// # You chose rock. Computer chose scissors. You win!

// FR008 — Reject an invalid or missing move.
// If no move is given, or it isn't one of rock, paper or scissors, print a
// usage message instead of letting the program crash or silently guess.

let args = process.argv.slice(2);
const options = ['rock', 'paper', 'scissors'];
const userMove = args[0]?.toLowerCase(); //shorter version for:
// const userMove = args.length !== 0 ? args[0].toLowerCase() : null;
let computerMove = '';
let result;

const isValidMove = () => {
  let userChoiceInOptions = options.includes(userMove);
  return userChoiceInOptions;
};

const setComputerMove = () => {
  let randomNumber = Math.floor(Math.random() * options.length);
  computerMove = options[randomNumber];
};

const setWinner = (a, b) => {
  if (a == b ) {
    result = 'It is a tie!';
  } else if (a == 'rock' && b == 'scissors' || a == 'paper' && b == 'rock' || a == 'scissors' && b == 'paper') {
    result = 'You win!'
  } else {
    result = 'Computer wins!'
  }

  return result;
}

const startGame = () => {
  if (!isValidMove()) {
    console.log('Enter 1 valid option: rock, paper or scissors.');
    return
  }

  setComputerMove();
  setWinner(userMove, computerMove);
  console.log(`You chose ${userMove}. Computer chose ${computerMove}. ${result}`);
};

startGame();
